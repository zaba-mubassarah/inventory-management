import Image from "next/image";
import LeftSideImage from "../leftSideImage.jpg";

export default function LoginPage() {
  return (
    <div className="flex w-full h-screen">
      <div className="w-1/2 h-full bg-gray-200 flex flex-col justify-center items-center p-12">
        <Image
          src={LeftSideImage}
          alt="Abstract background image"
          width={500}
          height={500}
          className="mb-8 shadow-lg"
        />
        <div className="text-center text-gray-800">
          <h1 className="font-bold text-[32px] mb-6">Organize Everything</h1>
          <p className="text-xl">
            Keep track of your belongings, warranties, and important documents
            all in one secure place.
          </p>
        </div>
      </div>
      <div className="w-1/2 h-full p-12 flex flex-col justify-center items-center bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Login</h1>
        <form className="flex flex-col w-80">
          <input
            type="email"
            placeholder="Email"
            className="mb-3 p-2 border border-gray-300 rounded"
          />
          <input
            type="password"
            placeholder="Password"
            className="mb-6 p-2 border border-gray-300 rounded"
          />
          <button
            type="submit"
            className="p-3 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
