interface IProps {}
const TodoSekeleton = ({}: IProps) => {
  return (
    <div className="max-w-lg mx-auto flex items-center justify-between pb-4">
      <div>
        <div className="bg-gray-300 h-2.5 bg-neutral-quaternary rounded-full w-24 mb-2.5"></div>
      </div>
      <div className="flex items-center space-x-2">
        <div className="bg-gray-300 h-2.5 bg-default rounded-full w-12"></div>
        <div className="bg-gray-300 h-2.5 bg-default rounded-full w-12"></div>
      </div>
    </div>
  );
};

export default TodoSekeleton;
