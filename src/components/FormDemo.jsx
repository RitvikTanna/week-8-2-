import { useForm } from "react-hook-form";

function FormDemo() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const submitForm = (data) => {
    console.log(data);
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={handleSubmit(submitForm)}
        className="bg-gray-300"
        
      >
        <h1 className="text-xl font-bold text-center">Form</h1>

        
        <div>
          <input
            type="text"
            placeholder="Username"
            className="border p-2 w-full"
            {...register("username", {
              required: true,
              minLength: 3
            })}
          />

          {errors.username?.type === "required" && (
            <p className="text-red-500 text-sm">
              Username is required
            </p>
          )}

          {errors.username?.type === "minLength" && (
            <p className="text-red-500 text-sm">
              Minimum 3 characters required
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full"
            {...register("email", { required: true })}
          />

          {errors.email && (
            <p className="text-red-500 text-sm">
              Email is required
            </p>
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          SUBMIT
        </button>
      </form>
    </div>
  );
}

export default FormDemo;