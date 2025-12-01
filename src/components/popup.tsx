
// import React from "react";
// import productImg from "../assets/images/Asgaard sofa 1.png";

// interface Props {
//   isOpen: boolean;
//   onClose: () => void;
//   size: string;
//   color: string;
//   quantity: number;
//   price?: number;
// }

// const Popup: React.FC<Props> = ({
//   isOpen,
//   onClose,
//   size,
//   color,
//   quantity,
//   price = 250000,
// }) => {
//   const subtotal = quantity * price;

//   return (
//     <>
//       {/* Overlay */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-30 z-[9999]"
//           onClick={onClose}
//         ></div>
//       )}

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 right-0 w-[360px] bg-white shadow-xl z-[10000] p-6 transition-transform duration-300
//         ${isOpen ? "translate-x-0" : "translate-x-full"}`}
//       >
//         {/* Header */}
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl font-semibold">Shopping Cart</h2>
//           <button onClick={onClose}>✕</button>
//         </div>

//         {/* Product */}
//         <div className="flex items-center gap-4 border-b pb-4">
//           <img src={productImg} className="w-20 h-20 rounded-md bg-[#FFF9E5]" />

//           <div>
//             <h3 className="font-medium">Asgaard Sofa</h3>
//             <p className="text-sm text-gray-500">
//               {quantity} × Rs. {price.toLocaleString()}
//             </p>

//             {/* Selected Size */}
//             <p className="text-sm text-gray-600 mt-1">
//               <b>Size:</b> {size}
//             </p>

//             {/* Selected Color */}
//             <p className="text-sm text-gray-600 mt-1 flex items-center gap-2">
//               <b>Color:</b>
//               <span
//                 className="inline-block h-4 w-4 rounded-full border"
//                 style={{ backgroundColor: color }}
//               ></span>
//             </p>
//           </div>
//         </div>

//         {/* Subtotal */}
//         <div className="flex justify-between mt-6 text-lg font-medium">
//           <span>Subtotal:</span>
//           <span>Rs. {subtotal.toLocaleString()}</span>
//         </div>

//         {/* Buttons */}
//         <div className="mt-8 flex flex-col gap-4">
//           <button className="border border-black py-2 rounded-md">
//             View Cart
//           </button>
//           <button className="bg-black text-white py-2 rounded-md">
//             Checkout
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Popup;
import React from "react";

interface Product {
  name: string;
  image: string;
  price: number;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  size: string;
  color: string;
  quantity: number;
  product: Product; // 🟢 Dynamic product
}

const Popup: React.FC<Props> = ({
  isOpen,
  onClose,
  size,
  color,
  quantity,
  product,
}) => {
  const subtotal = quantity * product.price;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-[9999]"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 w-[360px] bg-white shadow-xl z-[10000] p-6 transition-transform duration-300
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Shopping Cart</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {/* Product */}
        <div className="flex items-center gap-4 border-b pb-4">
          <img
            src={product.image}
            className="w-20 h-20 rounded-md bg-[#FFF9E5]"
            alt={product.name}
          />

          <div>
            <h3 className="font-medium">{product.name}</h3>
            <p className="text-sm text-gray-500">
              {quantity} × Rs. {product.price.toLocaleString()}
            </p>

            {/* Selected Size */}
            <p className="text-sm text-gray-600 mt-1">
              <b>Size:</b> {size}
            </p>

            {/* Selected Color */}
            <p className="text-sm text-gray-600 mt-1 flex items-center gap-2">
              <b>Color:</b>
              <span
                className="inline-block h-4 w-4 rounded-full border"
                style={{ backgroundColor: color }}
              ></span>
            </p>
          </div>
        </div>

        {/* Subtotal */}
        <div className="flex justify-between mt-6 text-lg font-medium">
          <span>Subtotal:</span>
          <span>Rs. {subtotal.toLocaleString()}</span>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col gap-4">
          <button className="border border-black py-2 rounded-md">
            View Cart
          </button>
          <button className="bg-black text-white py-2 rounded-md">
            Checkout
          </button>
        </div>
      </div>
    </>
  );
};

export default Popup;
