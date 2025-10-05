import React from 'react'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import NewTask from './NewTask'
import FaildTask from './FaildTask'

const Tasklist = ({ data }) => {
  console.log(data);

  return (
    <>
      <div
        id="tasklist"
        className="h-[55%] overflow-auto w-full flex items-center justify-start gap-5 flex-nowrap py-5 mt-10"
      >
        {data.tasks.map((task, i) => {
          if (task.active) {
            return <AcceptTask key={i} data={task} />;
          } else if (task.completed) {
            return <CompleteTask key={i} data={task} />;
          } else if (task.newTask) {
            return <NewTask key={i} data={task} />;
          } else if (task.failed) {
            return <FaildTask key={i} data={task} />;
          }
          return null; // always return something
        })}
      </div>
    </>
  );
};

export default Tasklist;
