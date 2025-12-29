import { useState } from "react";

const App = () => {
  const [title, setTitel] = useState("");
  const [Details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const CopyTask = [...task];
    CopyTask.push({ title, Details });
    setTask(CopyTask);

    setTitel("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const CopyTask = [...task];
    CopyTask.splice(idx, 1);
    setTask(CopyTask);
  };

  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-4 lg:w-1/2 items-start p-10 flex-col"
      >
        {" "}
        <h1 className="text-3xl font-bold">Add Notes</h1>
        {/* PAHLA INPUT FOR HEADING */}
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="w-full px-5 py-2 border-2 rounded outline-none"
          value={title}
          onChange={(e) => {
            setTitel(e.target.value);
          }}
        />
        {/* DETAILED VAWA INPUT */}
        <textarea
          placeholder="Write Details Here"
          name=""
          id=""
          className="w-full h-32 px-5 py-2 border-2 outline-none rounded"
          value={Details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>
        <button className="bg-white text-black w-full px-5 py-2 active:bg-red-400 cursor-pointer active:scale-95 rounded">
          Add Notes
        </button>
      </form>
      <div className="p-10">
        <h1 className="text-3xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex justify-between flex-col relative h-52 w-40 rounded-xl py-4 px-4 text-black bg-cover bg-[url('/Notes-cover.jpg')]"
              >
                <div>
                  <h3 className=" leading-tight text-sms text-gray-800 font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-3 leading-tight text-sm font-medium text-gray-700">
                    {elem.Details}
                  </p>
                </div>
                <button
                  onClick={deleteNote}
                  className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
