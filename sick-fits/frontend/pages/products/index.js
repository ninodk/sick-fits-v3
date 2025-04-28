import { useRouter } from 'next/router';
import Pagination from '../../components/Pagination';
import Products from '../../components/Products';

export default function ProductsPage() {
  const { query } = useRouter();
  console.log(useRouter());

  const page = parseInt(query.page);
  return (
    <div>
      {/* If there is no page passed to the query, meaning that we are on the home/products page then we default to 1 */}
      <Pagination page={page || 1} />
      <Products page={page || 1} />
      <Pagination page={page || 1} />
    </div>
  );
}
