import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const KanbanBoard = ({ initialTasks, onStatusChange }) => {
  const [columns, setColumns] = useState({
    todo: { name: "To Do", tasks: [] },
    inProgress: { name: "In Progress", tasks: [] },
    done: { name: "Done", tasks: [] },
  });

  // 🔽 Update Kanban when tasks change (e.g., project filter changes)
  useEffect(() => {
    setColumns({
      todo: { name: "To Do", tasks: initialTasks.filter(t => t.status === "todo") },
      inProgress: { name: "In Progress", tasks: initialTasks.filter(t => t.status === "inProgress") },
      done: { name: "Done", tasks: initialTasks.filter(t => t.status === "done") },
    });
  }, [initialTasks]);


  const onDragEnd = (result) => {
    if (!result.destination) return;
    const { source, destination } = result;

    // Moving task within or between columns
    const sourceCol = columns[source.droppableId];
    const destCol = columns[destination.droppableId];
    const sourceTasks = [...sourceCol.tasks];
    const destTasks = [...destCol.tasks];
    const [moved] = sourceTasks.splice(source.index, 1);
    moved.status = destination.droppableId;

    if (source.droppableId === destination.droppableId) {
      destTasks.splice(destination.index, 0, moved);
      const updated = { ...columns, [source.droppableId]: { ...sourceCol, tasks: destTasks } };
      setColumns(updated);
    } else {
      destTasks.splice(destination.index, 0, moved);
      const updated = {
        ...columns,
        [source.droppableId]: { ...sourceCol, tasks: sourceTasks },
        [destination.droppableId]: { ...destCol, tasks: destTasks },
      };
      setColumns(updated);
    }

    // Call parent callback to update DB or state
    onStatusChange?.(moved);
  };

  return (
    <div className="kanban-container">
      <DragDropContext onDragEnd={onDragEnd}>
        {Object.entries(columns).map(([id, column]) => (
          <Droppable droppableId={id} key={id}>
            {(provided, snapshot) => (
              <div
                className={`kanban-column ${snapshot.isDraggingOver ? "dragging-over" : ""}`}
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                <h4>{column.name}</h4>
                {column.tasks.map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                    {(provided, snapshot) => (
                      <div
                        className={`kanban-task ${snapshot.isDragging ? "dragging" : ""}`}
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <p className="task-title">{task.title}</p>
                        <span className="task-desc">{task.description}</span>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </DragDropContext>
    </div>
  );
};

export default KanbanBoard;
