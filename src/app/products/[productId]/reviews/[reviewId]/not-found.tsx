// "use client";

// import { usePathname } from "next/navigation";

// export default function notFound() {
//     const pathname = usePathname();
//     const productId = pathname.split('/')[2];
//     const reviewId = pathname.split('/')[4];

//     return (
//         <div>
//             <h2>Review {reviewId} not found for Product {productId}</h2>
//         </div>
//     );
// }

//a drier version:

"use client";

import { usePathname } from "next/navigation";

export default function NotFound() {
    const pathname = usePathname();

    const parts = pathname.split("/");

    const productId = parts[2];
    const reviewId = parts[4];

    return (
        <div>
            <h2>
                Review {reviewId} not found for Product {productId}
            </h2>
        </div>
    );
}