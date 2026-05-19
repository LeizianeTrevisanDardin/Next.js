export default async function ProductDetails({ 
    params,
}: { 
    params: Promise<{ productId: string }>;
}) {
  const productID= (await params).productId;
  return <h1>Product Details for {productID}</h1>
}


