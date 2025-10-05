import Loading from "./Loading";

const SuspenseFallback = () => {
  return (
    <div className="w-full h-full flex items-center justify-center dark:bg-dark-600">
      <Loading />
    </div>
  );
};

export default SuspenseFallback;
