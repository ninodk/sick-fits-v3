import gql from 'graphql-tag';
import { PAGINATION_QUERY } from '../components/Pagination';
/*
 * FIELD POLICY
 *   A field policy lives inside a Type Policy Object, which gets passed to the InMemoryCache config of Apollo Client
 */
export default function paginationField() {
  return {
    /*
     * KeyArgs
     *  true : Apollo Cache will use the fieldname as a key (default)
     *  false : we handle it ourselves
     */
    keyArgs: false,
    /*
     * FIELD POLICY - read function
     *  Arguments:
     *    existing: if there are, return them, else an empty array
     *    args: Skip and First values
     *    cache: Apollo Cache
     *  Two possible returns
     *    1. Return the items bcs they are already in the cache
     *    2. Return false from here meaning that it'll make a network request (execute Merge function)
     */
    read(existing = [], { args, cache }) {
      // console.log({ existing, args, cache });
      const { skip, first } = args;
      // Read the number of items on the page from the cache
      const data = cache.readQuery({ query: PAGINATION_QUERY });
      // console.log(data);
      const count = data?._allProductsMeta?.count;
      const page = skip / first + 1;
      const pages = Math.ceil(count / first);
      /*
       * SLICING THE ITEMS - Determining the items for the give page using the Skip and First Values
       *   Return: items
       *   Context: The InMemoryCache config uses the reference to the item(s) as their Key in the cache. (keyArgs is false)
       *
       */
      const items = existing.slice(skip, skip + first).filter((x) => x);
      // console.log(items);
      // console.log(existing.length);

      /*
       * IF - Statement
       *  There are items
       *  AND there aren't enough items to satisfy how many were requested
       *  AND we are on the last page
       * THEN
       *  return the items
       *
       * Context:
       *
       * We're on the last page and we don't have any more items to give, so just return what we have
       */
      if (items.length && items.length !== first && page === pages) {
        return items;
      }

      /*
      * IF - Statement
          Number of items DOES NOT EQUAL to first (number of items we request)
        THEN
          return false - ask the network to query the items
        
        Context: 

        We're on a page were a item slot is empty, because we might have deleted one. 
        We're not on the last page so we need to request the network to refetch our query.
      */
      if (items.length !== first) {
        // We don't have any items we must go to the network to fetch them
        return false;
      }
      /*
       * IF - Statement
       *   There are items (and the amount of items = items we want per page)
       * THEN
       *   return the items
       *
       * Context:
       *  In every other alternative scenario - if there are items return them!
       */
      if (items.length) {
        // console.log(`There are ${items.length} items in the cache! Gonna send them to apollo`);
        return items;
      }

      // Fallback to network (just in case the IF statements don't workout)
      return false;
    },
    /*
     * FIELD POLICY - merge function
     *  Merge function executes when Apollo Client returns from the network
     *  Arguments
     *    existing: existing items
     *    incoming: incoming items from the network
     *    args (object): skip and first value
     */
    merge(existing, incoming, { args }) {
      const { skip, first } = args;
      // console.log(`Merging ${incoming.length} items from the network `);
      // console.log(`incoming items: `, incoming);
      /*
       * Solving Cache Invalidation Method
       *    When an item gets deleted or in any other scenario we need to move down a single item in the cache
       */
      // 1. Take a copy of the existing items IF there are any
      const merged = existing ? existing.slice(0) : [];
      // console.log('existing: ', merged);

      // 2. Empty Slots - filling previous slots as null
      for (let i = skip; i < skip + incoming.length; ++i) {
        merged[i] = incoming[i - skip];
      }
      // console.log(`merged result: `, merged);
      // finally we return the merged items from the cache
      return merged;
    },
  };
}
