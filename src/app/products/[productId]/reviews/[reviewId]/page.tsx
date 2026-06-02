import { notFound } from 'next/navigation';

export default async function ProductReview({
    params,
} : {
    params: Promise<{ productId: string; reviewId: string }>;
}) {
    const { productId, reviewId } = await params;
    if(parseInt(reviewId) > 1000) {//remember to parse reviewId to integer because it is string by default and we need to compare it with number
        notFound();
    }
    return (
        <h1>Review {reviewId} for Product {productId}</h1>
    );
}
