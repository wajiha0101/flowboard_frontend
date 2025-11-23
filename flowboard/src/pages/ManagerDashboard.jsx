import React, { useState, useEffect, useCallback, memo, useMemo, Component, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar, Nav, Button, Offcanvas, ListGroup, Card, Form, NavDropdown, Container, Row, Col, Badge, InputGroup, ProgressBar, Modal, Tooltip, OverlayTrigger, Table, Toast, ToastContainer, Alert } from 'react-bootstrap';
import { Chart, registerables } from 'chart.js';
import 'chartjs-adapter-date-fns';
import _ from 'lodash';
import "../assets/style.css";
import { Zap, Menu, X, ArrowRight } from "lucide-react";
import { MagneticButton } from "../components/magnetic-button";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

Chart.register(...registerables);

class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container text-center mt-5">
          <h1 className="text-danger">Something went wrong.</h1>
          <p>{this.state.error?.message || 'Unknown error'}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const TaskChart = memo(({ chartData, currentPage, darkMode }) => {
  useEffect(() => {
    if (chartData && currentPage === 'dashboard') {
      const ctx = document.getElementById('taskChart').getContext('2d');
      if (window.myChart) window.myChart.destroy();
      window.myChart = new Chart(ctx, {
        type: 'pie',
        data: {
          labels: chartData.labels,
          datasets: [{
            label: chartData.datasets[0].label,
            data: chartData.datasets[0].data,
            backgroundColor: ["#ec4899", "#f9a8d4", "#fbcfe8"],
borderColor: "#ec4899",

          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { color: darkMode ? '#F3F4F6' : '#1F2937', font: { size: 12, family: 'Roboto' } } },
            title: { display: true, text: 'Task Distribution', color: darkMode ? '#F3F4F6' : '#1F2937', font: { size: 16, family: 'Roboto' } },
            tooltip: { enabled: true, backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 }
          },
          elements: {
            arc: {
              borderWidth: 0
            }
          }
        }
      });
      return () => {
        if (window.myChart) window.myChart.destroy();
      };
    }
  }, [chartData, currentPage, darkMode]);

  return <div className="chart-container"><canvas id="taskChart"></canvas></div>;
});

const TrendsChart = memo(({ trendsData, currentPage, darkMode }) => {
  useEffect(() => {
    if (trendsData && currentPage === 'dashboard') {
      const ctx = document.getElementById('trendsChart').getContext('2d');
      if (window.myTrendsChart) window.myTrendsChart.destroy();
      window.myTrendsChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: trendsData.labels,
          datasets: [{
            label: trendsData.datasets[0].label,
            data: trendsData.datasets[0].data,
            borderColor: "#ec4899",
            backgroundColor: ["#ec4899", "#f9a8d4", "#fbcfe8"],
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { color: darkMode ? '#F3F4F6' : '#1F2937', font: { size: 12, family: 'Roboto' } } },
            title: { display: true, text: 'Tasks Completed (Last 30 Days)', color: darkMode ? '#F3F4F6' : '#1F2937', font: { size: 16, family: 'Roboto' } },
            tooltip: { enabled: true, backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 }
          },
          scales: {
            y: { beginAtZero: true, ticks: { color: darkMode ? '#F3F4F6' : '#1F2937' }, grid: { color: 'rgba(0,0,0,0.1)' } },
            x: { ticks: { color: darkMode ? '#F3F4F6' : '#1F2937' }, grid: { color: 'rgba(0,0,0,0.1)' } }
          }
        }
      });
      return () => {
        if (window.myTrendsChart) window.myTrendsChart.destroy();
      };
    }
  }, [trendsData, currentPage, darkMode]);

  return <div className="chart-container"><canvas id="trendsChart"></canvas></div>;
});

const WorkloadChart = memo(({ workloadData, currentPage, darkMode }) => {
  useEffect(() => {
    if (workloadData && currentPage === 'dashboard') {
      const ctx = document.getElementById('workloadChart').getContext('2d');
      if (window.myWorkloadChart) window.myWorkloadChart.destroy();
      window.myWorkloadChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: workloadData.labels,
          datasets: [{
            label: workloadData.datasets[0].label,
            data: workloadData.datasets[0].data,
            backgroundColor: workloadData.datasets[0].data.map(count => count > 3 ? '#E5E7EB' :'#ec4899'
),
            borderColor: "#ec4899",
            borderWidth: 1
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            title: { display: true, text: 'Employee Workload', color: darkMode ? '#F3F4F6' : '#1F2937', font: { size: 16, family: 'Roboto' } },
            tooltip: {
              enabled: true,
              backgroundColor: 'rgba(0,0,0,0.8)',
              borderColor: 'rgba(255,255,255,0.1)',
              borderWidth: 1,
              callbacks: {
                label: (context) => `${context.parsed.x} tasks`
              }
            }
          },
          scales: {
            x: {
              beginAtZero: true,
              ticks: { color: darkMode ? '#F3F4F6' : '#1F2937', stepSize: 1 },
              title: { display: true, text: 'Number of Tasks', color: darkMode ? '#F3F4F6' : '#1F2937', font: { family: 'Roboto' } },
              grid: { color: 'rgba(0,0,0,0.1)' }
            },
            y: {
              ticks: { color: darkMode ? '#F3F4F6' : '#1F2937' },
              title: { display: true, text: 'Employees', color: darkMode ? '#F3F4F6' : '#1F2937', font: { family: 'Roboto' } },
              grid: { color: 'rgba(0,0,0,0.1)' }
            }
          }
        }
      });
      return () => {
        if (window.myWorkloadChart) window.myWorkloadChart.destroy();
      };
    }
  }, [workloadData, currentPage, darkMode]);

  return <div className="chart-container"><canvas id="workloadChart"></canvas></div>;
});

const DashboardPage = memo(({ isLoading, profile, selectedProjectFilter, setSelectedProjectFilter, projects, todoItems, handleToggleTodo, isTransitioning, setShowTaskModal, setShowTodoModal, notifications, upcomingDeadlines, workloadData, currentPage, darkMode, chartData, trendsData, dashboardFilteredProjects, handleNavClick, kpiData }) => (
<Container fluid className="main-content manager-dashboard animate-fade-in" style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
    {isLoading ? (
      <div className="skeleton" style={{ height: '400px', borderRadius: '12px', backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur
 }}></div>
    ) : (
      <>
        <Row className="mb-3 align-items-center">
          <Col>
            <h2 className="mb-0"><i className="bi bi-speedometer2 icon-margin"></i>Welcome, {profile.fullName}</h2>
          </Col>
          <Col md={3}>
            <Form.Select
              value={selectedProjectFilter || ''}
              onChange={(e) => setSelectedProjectFilter(e.target.value ? Number(e.target.value) : null)}
              aria-label="Filter by project"
            >
              <option value="">All Projects</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>{project.projectName}</option>
              ))}
            </Form.Select>
          </Col>
        </Row>
        <Row className="mb-3">
          <Col md={3}>
            <Card className="shadow-sm mb-3 border-0" style={{ borderRadius: '12px' }}>
              <Card.Body>
                <Card.Title><i className="bi bi-lightning icon-margin"></i>Quick Actions</Card.Title>
                <Button variant="primary" className="quick-action-btn primary-bg mb-2 w-100" onClick={() => setShowTaskModal(true)} disabled={isTransitioning} aria-label="Add Task"><i className="bi bi-plus-circle icon-margin"></i>Add Task</Button>
                <Button variant="primary" className="quick-action-btn primary-bg mb-2 w-100" onClick={() => setShowTodoModal(true)} disabled={isTransitioning} aria-label="Add Reminder"><i className="bi bi-plus-circle icon-margin"></i>Add Reminder</Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={9}>
            <Card className="shadow-sm mb-3 border-0" style={{ borderRadius: '12px' }}>
              <Card.Body>
                <Card.Title><i className="bi bi-check-square icon-margin"></i>To-Do List</Card.Title>
                <ListGroup variant="flush">
                  {todoItems.slice(0, 5).map((todo, index) => (
                    <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                      <span>
                        {'• '} {todo.note} <small className="text-muted">({todo.createdDate})</small>
                      </span>
                      <Button variant="link" onClick={() => handleToggleTodo(todo.id)} disabled={isTransitioning} aria-label={todo.isCompleted ? 'Mark as incomplete' : 'Mark as complete'}>
                        <i className={todo.isCompleted ? 'bi bi-check-square-fill' : 'bi bi-square'}></i>
                      </Button>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row className="mb-3">
          <Col md={3}>
            <Card className="shadow-sm mb-3 border-0  kpi-card" style={{backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur
, borderRadius: '12px'}}>
              <Card.Body>
                <Card.Title><i className="bi bi-list-ul icon-margin"></i>Total Tasks</Card.Title>
                <h3>{kpiData.totalTasks}</h3>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="shadow-sm mb-3 border-0 kpi-card" style={{backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur
, borderRadius: '12px'}}>
              <Card.Body>
                <Card.Title><i className="bi bi-check-circle-fill icon-margin"></i>Completed</Card.Title>
                <h3>{kpiData.completed}</h3>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="shadow-sm mb-3 border-0  kpi-card" style={{backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur
, borderRadius: '12px'}}>
              <Card.Body>
                <Card.Title><i className="bi bi-hourglass-split icon-margin"></i>In Progress</Card.Title>
                <h3>{kpiData.inProgress}</h3>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="shadow-sm mb-3 border-0  kpi-card" style={{backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur
, borderRadius: '12px'}}>
              <Card.Body>
                <Card.Title><i className="bi bi-exclamation-triangle icon-margin"></i>Overdue</Card.Title>
                <h3>{kpiData.overdue}</h3>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row className="mb-3">
          <Col md={3}>
            <Card className="shadow-sm mb-3 border-0" style={{ borderRadius: '12px' }}>
              <Card.Body>
                <Card.Title><i className="bi bi-bell icon-margin"></i>Notifications</Card.Title>
                <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                  <ListGroup variant="flush">
                    {notifications.slice(0, 5).map((notif, index) => (
                      <ListGroup.Item key={`notif-${index}`}>
                        <i className={`bi ${notif.type === 'task_completed' ? 'bi-check-circle' : notif.type === 'task_overdue' ? 'bi-exclamation-triangle' : notif.type === 'collaboration' ? 'bi-chat-dots' : 'bi-info-circle'} icon-margin`}></i>
                        {notif.message} <small className="text-muted">({notif.timestamp})</small>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </div>
                <Card.Title className="mt-3"><i className="bi bi-calendar-event icon-margin"></i>Upcoming Deadlines</Card.Title>
                <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                  <ListGroup variant="flush">
                    {upcomingDeadlines.length ? (
                      upcomingDeadlines.map((item, index) => {
                        const dueDate = new Date(item.dueDate);
                        const today = new Date();
                        const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
                        const badgeVariant = daysUntilDue < 0 ? 'danger' : daysUntilDue < 3 ? 'warning' : 'success';
                        return (
                          <ListGroup.Item key={`deadline-${index}`}>
                            <i className={`bi bi-${item.type === 'task' ? 'list-task' : 'briefcase'} icon-margin`}></i>
                            {item.type === 'task' ? item.taskName : item.projectName}
                            <Badge bg={badgeVariant} className="ms-2">
                              Due: {item.dueDate}
                            </Badge>
                          </ListGroup.Item>
                        );
                      })
                    ) : (
                      <ListGroup.Item>No deadlines in the next 7 days</ListGroup.Item>
                    )}
                  </ListGroup>
                </div>
              </Card.Body>
            </Card>
            <Card className="shadow-sm mb-3 border-0" style={{ borderRadius: '12px' }}>
              <Card.Body className="p-2">
                <Card.Title><i className="bi bi-people icon-margin"></i>Employee Workload</Card.Title>
                <WorkloadChart workloadData={workloadData} currentPage={currentPage} darkMode={darkMode} />
              </Card.Body>
            </Card>
          </Col>
          <Col md={9}>
            <Card className="shadow-sm mb-3 border-0" style={{ borderRadius: '12px' }}>
              <Card.Body className="p-2">
                <Card.Title><i className="bi bi-graph-up-arrow icon-margin"></i>Task Analytics</Card.Title>
                <TaskChart chartData={chartData} currentPage={currentPage} darkMode={darkMode} />
                <TrendsChart trendsData={trendsData} currentPage={currentPage} darkMode={darkMode} />
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row>
          <Col>
            <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
              <Card.Body>
                <Card.Title><i className="bi bi-kanban icon-margin"></i>Projects Overview</Card.Title>
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>Project Name</th>
                      <th>Description</th>
                      <th>Progress</th>
                      <th>Due Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardFilteredProjects.map(project => (
                      <tr key={project.id}>
                        <td>
                          <Button
                            variant="link"
                            onClick={() => handleNavClick('project-detail', project.id)}
                            style={{ padding: 0, textDecoration: 'none', color: darkMode ? '#F3F4F6' : '#1F2937' }}
                            aria-label={`View details for ${project.projectName}`}
                          >
                            {project.projectName}
                          </Button>
                        </td>
                        <td>{project.description}</td>
                        <td>
                          <ProgressBar now={project.progress} label={`${project.progress}%`} />
                        </td>
                        <td>{project.dueDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </>
    )}
  </Container>
));

const ProjectDetailPage = memo(({ isTransitioning, projects, selectedProjectId, handleNavClick }) => {
  const [localIsLoading, setLocalIsLoading] = useState(true);

  useEffect(() => {
    setLocalIsLoading(true);
    const timer = setTimeout(() => setLocalIsLoading(false), 1000); // Simulate loading delay
    return () => clearTimeout(timer);
  }, []);

  const selectedProject = projects.find(p => p.id === selectedProjectId) || {};

  return (
    <Container
      fluid
      className="main-content animate-fade-in"
      style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}
    >
      {localIsLoading ? (
        <div
          className="skeleton"
          style={{
            height: '400px',
            borderRadius: '12px',
           backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur

          }}
        ></div>
      ) : (
        <>
          <Row className="mb-3 align-items-center">
            <Col>
              <h2 className="mb-0">
                <i className="bi bi-briefcase icon-margin"></i>
                {selectedProject.projectName}
              </h2>
            </Col>
          </Row>
          <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
            <Card.Body>
              <Row>
                <Col md={12}>
                  <p>
                    <strong>Manager:</strong> {selectedProject.manager}
                  </p>
                  <p className="fs-3">
                    <strong>Description:</strong> {selectedProject.description}
                  </p>
                  <p>
                    <strong>Status:</strong>{' '}
                    <Badge
                      bg={
                        selectedProject.status === 'Active'
                          ? 'success'
                          : 'secondary'
                      }
                    >
                      {selectedProject.status}
                    </Badge>
                  </p>
                  <p>
                    <strong>Start Date:</strong> {selectedProject.startDate}
                  </p>
                  <p>
                    <strong>Due Date:</strong> {selectedProject.dueDate}
                  </p>
                  <p>
                    <strong>Progress:</strong> {selectedProject.progress}%
                  </p>
                  <p>
                    <strong>Team Members:</strong>{' '}
                    {selectedProject.teamMembers?.join(', ') || 'None'}
                  </p>
                </Col>
              </Row>
              <Button
                variant="primary"
                onClick={() => handleNavClick('tasks', selectedProject.id)}
                className="mt-3"
                aria-label={`View all tasks for ${selectedProject.projectName}`}
              >
                View All Tasks
              </Button>
            </Card.Body>
          </Card>
        </>
      )}
    </Container>
  );
});

const ProjectsPage = memo(({ isLoading, projects, darkMode, selectedProjectId, currentPage, handleNavClick, tasks, isTransitioning, showProjects, setShowProjects }) => (
  <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>      
    {isLoading ? (
      <div className="skeleton" style={{ height: '400px', borderRadius: '12px', backgroundColor: 'rgba(40, 4, 22, 0.08)' // soft pink blur
 }}></div>
    ) : (
      <>
        <Row className="mb-3 align-items-center">
          <Col>
            <h2 className="mb-0"><i className="bi bi-briefcase icon-margin"></i>Projects</h2>
          </Col>
        </Row>
        <Row>
          {projects.map(project => {
            const projectTasks = tasks.filter(t => t.projectId === project.id);
            const tasksOverview = { toDo: projectTasks.filter(t => t.status === 'To Do').length, inProgress: projectTasks.filter(t => t.status === 'In Progress').length, done: projectTasks.filter(t => t.status === 'Done').length };
            return (
              <Col md={6} key={project.id} className="mb-4">
                <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
                  <Card.Header>
                    <Card.Title>
                      <Button
                        variant="link"
                        onClick={() => handleNavClick('project-detail', project.id)}
                        style={{ padding: 0, textDecoration: 'none', color: darkMode ? '#F3F4F6' : '#1F2937' }}
                        aria-label={`View details for ${project.projectName}`}
                      >
                        {project.projectName}
                      </Button>
                    </Card.Title>
                  </Card.Header>
                  <Card.Body>
                    <p><strong>Manager:</strong> {project.manager}</p>
                    <p className="fs-5"><strong>Description:</strong> {project.description}</p>
                    <p><strong>Status:</strong> <Badge bg={project.status === 'Active' ? 'success' : 'secondary'}>{project.status}</Badge></p>
                    <p><strong>Team Members:</strong> {project.teamMembers.join(', ')}</p>
                    <p><strong>Tasks Overview:</strong> To Do: {tasksOverview.toDo} | In Progress: {tasksOverview.inProgress} | Done: {tasksOverview.done}</p>
                    <ProgressBar now={project.progress} label={`${project.progress}%`} />
                    <p><strong>Due Date:</strong> {project.dueDate}</p>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      </>
    )}
  </Container>
));

const TasksPage = memo(({ statusFilter, setStatusFilter, sortedTasks, handleSort, sortConfig, handleNavClick, setEditTask, setShowTaskEditModal, handleDeleteTask, isTransitioning }) => {
  const [localIsLoading, setLocalIsLoading] = useState(true);

  useEffect(() => {
    setLocalIsLoading(true);
    const timer = setTimeout(() => setLocalIsLoading(false), 1000); // Simulate loading delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <Container
      fluid
      className="main-content animate-fade-in"
      style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}
    >
      {localIsLoading ? (
        <div
          className="skeleton"
          style={{
            height: '400px',
            borderRadius: '12px',
           backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur

          }}
        ></div>
      ) : (
        <>
          <Row className="mb-3 align-items-center">
            <Col>
              <h2 className="mb-0">
                <i className="bi bi-list-task icon-margin"></i>Tasks
              </h2>
            </Col>
            <Col md={3}>
              <Form.Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="All">All Statuses</option>
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </Form.Select>
            </Col>
          </Row>
          <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
            <Card.Body>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th onClick={() => handleSort('taskName')} style={{ cursor: 'pointer' }}>
                      Task Name {sortConfig.key === 'taskName' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
                    </th>
                    <th>Description</th>
                    <th onClick={() => handleSort('priority')} style={{ cursor: 'pointer' }}>
                      Priority {sortConfig.key === 'priority' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
                    </th>
                    <th>Status</th>
                    <th onClick={() => handleSort('dueDate')} style={{ cursor: 'pointer' }}>
                      Due Date {sortConfig.key === 'dueDate' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
                    </th>
                    <th>Assigned To</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedTasks.map((task) => (
                    <tr key={task.id}>
                      <td>{task.taskName}</td>
                      <td>{task.description}</td>
                      <td>
                        <Badge
                          bg={
                            task.priority === 'High'
                              ? 'danger'
                              : task.priority === 'Medium'
                              ? 'warning'
                              : 'success'
                          }
                        >
                          {task.priority}
                        </Badge>
                      </td>
                      <td>{task.status}</td>
                      <td>{task.dueDate}</td>
                      <td>{task.assignedEmployee}</td>
                      <td>
                        <Button
                          variant="link"
                          onClick={() => {
                            setEditTask(task);
                            setShowTaskEditModal(true);
                          }}
                          aria-label="Edit Task"
                        >
                          <i className="bi bi-pencil"></i>
                        </Button>
                        <Button
                          variant="link"
                          onClick={() => handleDeleteTask(task.id)}
                          aria-label="Delete Task"
                        >
                          <i className="bi bi-trash"></i>
                        </Button>
                        <Button
                          variant="link"
                          onClick={() => handleNavClick('task-work', null, task.id)}
                          aria-label="View Work"
                        >
                          <i className="bi bi-eye"></i>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </>
      )}
    </Container>
  );
});

const TaskWorkPage = memo(({ tasks, selectedTaskId, handleNavClick, isLoading, darkMode }) => {
  const selectedTask = tasks.find(t => t.id === selectedTaskId) || {};

  return (
    <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      {isLoading ? (
        <div className="skeleton" style={{ height: '400px', borderRadius: '12px', backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur
 }}></div>
      ) : (
        <>
          <Row className="mb-3 align-items-center">
            <Col>
              <h2 className="mb-0"><i className="bi bi-list-task icon-margin"></i>{selectedTask.taskName} - Work Done</h2>
            </Col>
          </Row>
          <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
            <Card.Body>
              <Row>
                <Col md={12}>
                  <p><strong>Assigned To:</strong> {selectedTask.assignedEmployee}</p>
                  <p><strong>Work Done:</strong></p>
                  <pre style={{ background: darkMode ? '#2D3748' : '#F7FAFC', padding: '15px', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
                    {selectedTask.workDone || 'No work submitted yet.'}
                  </pre>
                </Col>
              </Row>
              <Button variant="primary" onClick={() => handleNavClick('tasks')} className="mt-3" aria-label="Back to Tasks">Back to Tasks</Button>
            </Card.Body>
          </Card>
        </>
      )}
    </Container>
  );
});

const ReportsPage = memo(({ projects, tasks, chartRef, darkMode }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState('');

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [projects, tasks]);

  useEffect(() => {
    if (!chartRef || !chartRef.current || isLoading) return;

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    const filteredTasks = selectedProject
      ? tasks.filter((task) => task.projectId === Number(selectedProject))
      : tasks;

    const taskCounts = {};
    filteredTasks.forEach((task) => {
      const date = task.dueDate ? task.dueDate.split('T')[0] : 'Unknown';
      taskCounts[date] = (taskCounts[date] || 0) + 1;
    });

    const labels = Object.keys(taskCounts).sort();
    const data = labels.map((date) => taskCounts[date]);

    const updatedChartData = {
      labels: labels.length > 0 ? labels : ['No Data'],
      datasets: [
        {
          label: `Tasks by Due Date${selectedProject ? ` (${projects.find(p => p.id === Number(selectedProject))?.projectName || ''})` : ''}`,
          data: labels.length > 0 ? data : [0],
          backgroundColor: ["#ec4899", "#f9a8d4", "#fbcfe8"]  
,
          fill: true,
        },
      ],
    };

    if (chartRef.current.chart) {
      chartRef.current.chart.destroy();
    }

    const chart = new Chart(ctx, {
      type: 'line',
      data: updatedChartData,
      options: {
        responsive: true,
        scales: {
          y: { beginAtZero: true, title: { display: true, text: 'Number of Tasks' } },
          x: { title: { display: true, text: 'Due Date' } },
        },
        plugins: {
          legend: { display: true },
          title: { display: true, text: 'Task Trends Over Time', font: { size: 16 } },
        },
      },
    });

    chartRef.current.chart = chart;

    return () => {
      if (chartRef.current?.chart) {
        chartRef.current.chart.destroy();
      }
    };
  }, [selectedProject, tasks, chartRef, isLoading, projects]);

  const handleProjectChange = (e) => {
    setSelectedProject(e.target.value);
  };

  const handleExportCSV = () => {
    const filteredTasks = selectedProject
      ? tasks.filter((task) => task.projectId === Number(selectedProject))
      : tasks;

    const headers = ['ID,Task Name,Status,Priority,Assigned To,Project,Due Date'];
    const rows = filteredTasks.map((task) => {
      const project = projects.find((p) => p.id === task.projectId);
      return [
        task.id || '',
        `"${(task.taskName || '').replace(/"/g, '""')}"`,
        task.status || '',
        task.priority || '',
        task.assignedEmployee || '',
        project ? project.projectName : 'N/A',
        task.dueDate || '',
      ].join(',');
    });

    const csvContent = [...headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `task_report_${selectedProject || 'all'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', margin: '0 auto' }}>
        <div
          className="skeleton"
          style={{
            height: '400px',
            borderRadius: '12px',
            backgroundColor: 'rgba(167, 139, 250, 0.1)',
          }}
        ></div>
      </Container>
    );
  }

  return (
    <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', margin: '0 auto' }}>
      <div className="mb-4 d-flex justify-content-between align-items-center flex-wrap">
        <div>
          <h1 className="mb-2" style={{ fontSize: '2rem', fontWeight: '700' }}>
            <i className="bi bi-bar-chart-line me-2" style={{ color: '#e067b0ff' }}></i>Reports
          </h1>
          <p className="text-muted" style={{ fontSize: '1rem' }}>
            Analyze task trends and export reports for selected projects
          </p>
        </div>
        <div className="d-flex align-items-center flex-wrap gap-3">
          <Form.Group style={{ minWidth: '200px' }}>
            <Form.Select
              value={selectedProject}
              onChange={handleProjectChange}
              aria-label="Select Project"
              style={{ borderRadius: '6px' }}
            >
              <option value="">All Projects</option>
              {projects.length > 0 ? (
                projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.projectName}
                  </option>
                ))
              ) : (
                <option disabled>No projects available</option>
              )}
            </Form.Select>
          </Form.Group>
          <Button
            variant="primary"
            onClick={handleExportCSV}
            className="d-flex align-items-center"
            style={{ borderRadius: '6px', padding: '0.5rem 1.5rem',backgroundColor: '#ec4899', borderColor: "#ec4899"}}
            aria-label="Export Report as CSV"
          >
            <i className="bi bi-download me-2"></i>Export Report
          </Button>
        </div>
      </div>

      <Row>
        <Col md={12}>
          <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
            <Card.Body className="p-4">
              <canvas
                ref={chartRef}
                style={{ maxHeight: '400px', width: '100%' }}
                aria-label="Task Trends Chart"
              ></canvas>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
});

const TeamPage = memo(({ projects, users, isTransitioning, handleNavClick }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState('');

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000); // Simulate loading delay
  }, [projects]);

  const handleProjectChange = (e) => {
    setSelectedProject(e.target.value);
  };

  // Filter users based on selected project
  const filteredUsers = selectedProject
    ? users.filter(user => {
        const project = projects.find(p => p.id === Number(selectedProject));
        return project && project.teamMembers.includes(user.fullName);
      })
    : users;

  return (
    <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      {isLoading ? (
        <div
          className="skeleton"
          style={{
            height: '400px',
            borderRadius: '12px',
           backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur

          }}
        ></div>
      ) : (
        <>
          <Row className="mb-3 align-items-center">
            <Col>
              <h2 className="mb-0"><i className="bi bi-people icon-margin"></i>Team</h2>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Select
                  value={selectedProject}
                  onChange={handleProjectChange}
                  aria-label="Select Project"
                  style={{ borderRadius: '6px' }}
                >
                  <option value="">All Projects</option>
                  {projects.length > 0 ? (
                    projects.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.projectName}
                      </option>
                    ))
                  ) : (
                    <option disabled>No projects available</option>
                  )}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
            <Card.Body>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Full Name</th>
                    <th>Role</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                      <tr key={user.id}>
                        <td>
                          <Button
                            variant="link"
                            onClick={() => handleNavClick('user-profile', null, null, user.id)}
                            className="user-name-link"
                            disabled={isTransitioning}
                            aria-label={`View profile of ${user.fullName}`}
                            style={{ padding: 0, textDecoration: 'none', color: 'inherit' }}
                          >
                            {user.fullName}
                          </Button>
                        </td>
                        <td>{user.role}</td>
                        <td>{user.email}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">
                        No team members found for the selected project.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </>
      )}
    </Container>
  );
});

const UserProfilePage = memo(({ user, isTransitioning, handleNavClick }) => {
  const [localIsLoading, setLocalIsLoading] = useState(true);

  useEffect(() => {
    setLocalIsLoading(true);
    setTimeout(() => setLocalIsLoading(false), 1000);
  }, []);

  if (localIsLoading || !user) {
    return (
      <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', margin: '0 auto' }}>
        <div className="skeleton" style={{ height: '400px', borderRadius: '12px',backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur
 }}></div>
      </Container>
    );
  }

  return (
    <Container fluid className="user-profile-container animate-fade-in">
      <div className="user-profile-header">
        <Button
          variant="link"
          className="back-button"
          onClick={() => handleNavClick('team')}
          aria-label="Back to Team Members"
          disabled={isTransitioning}
        >
          <i className="bi bi-arrow-left"></i>
        </Button>
        <h1>
          <i className="bi bi-person-circle me-2"></i>{user.fullName}'s Profile
        </h1>
      </div>
      <Row>
        <Col md={12}>
          <Card className="user-profile-card">
            <Card.Body>
              <Row>
                <Col md={4} className="text-center mb-4 mb-md-0">
                  <i className="bi bi-person-circle user-profile-icon"></i>
                  <h4 className="mt-3">{user.fullName}</h4>
                  <p className="text-muted">{user.role}</p>
                </Col>
                <Col md={8} className="user-profile-info">
                  <h2>Personal Information</h2>
                  <Form.Group className="user-profile-form-group">
                    <Form.Label>Full Name:</Form.Label>
                    <Form.Control plaintext readOnly defaultValue={user.fullName} />
                  </Form.Group>
                  <Form.Group className="user-profile-form-group">
                    <Form.Label>Username:</Form.Label>
                    <Form.Control plaintext readOnly defaultValue={user.username} />
                  </Form.Group>
                  <Form.Group className="user-profile-form-group">
                    <Form.Label>Email:</Form.Label>
                    <Form.Control plaintext readOnly defaultValue={user.email} />
                  </Form.Group>
                  <Form.Group className="user-profile-form-group">
                    <Form.Label>Phone Number:</Form.Label>
                    <Form.Control plaintext readOnly defaultValue={user.phoneNumber} />
                  </Form.Group>
                  <Form.Group className="user-profile-form-group">
                    <Form.Label>Location:</Form.Label>
                    <Form.Control plaintext readOnly defaultValue={user.location} />
                  </Form.Group>
                  <Form.Group className="user-profile-form-group">
                    <Form.Label>Department:</Form.Label>
                    <Form.Control plaintext readOnly defaultValue={user.department} />
                  </Form.Group>
                  <Form.Group className="user-profile-form-group">
                    <Form.Label>Bio:</Form.Label>
                    <Form.Control plaintext readOnly defaultValue={user.bio} />
                  </Form.Group>
                  <Form.Group className="user-profile-form-group">
                    <Form.Label>Organization:</Form.Label>
                    <Form.Control plaintext readOnly defaultValue={user.organization} />
                  </Form.Group>
                  <h2>Contact Preferences</h2>
                  <Form.Group className="user-profile-form-group">
                    <Form.Label>Preferred Contact:</Form.Label>
                    <Form.Control plaintext readOnly defaultValue={user.preferredContact} />
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
});

const SettingsPage = memo(({ darkMode, setDarkMode, isTransitioning }) => {
  const [localIsLoading, setLocalIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState(null);
  const [formData, setFormData] = useState({
    emailTaskUpdates: true,
    emailDeadlines: true,
    pushNotifications: false,
    language: 'English',
    timeZone: 'UTC',
    twoFactorAuth: false,
    sessionTimeout: '30',
    dateFormat: 'MM/DD/YYYY',
  });

  useEffect(() => {
    setLocalIsLoading(true);
    setTimeout(() => setLocalIsLoading(false), 1000);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      console.log('Saving settings:', formData);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    }, 1000);
  };

  const resetForm = () => {
    setFormData({
      emailTaskUpdates: true,
      emailDeadlines: true,
      pushNotifications: false,
      language: 'English',
      timeZone: 'UTC',
      twoFactorAuth: false,
      sessionTimeout: '30',
      dateFormat: 'MM/DD/YYYY',
    });
  };

  return (
    <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      {localIsLoading ? (
        <div className="skeleton" style={{ height: '400px', borderRadius: '12px', backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur
 }}></div>
      ) : (
        <>
          <div className="mb-5">
            <h1 className="mb-2" style={{ fontSize: '2rem', fontWeight: '700' }}>
              <i className="bi bi-gear me-2"></i>Settings
            </h1>
            <p className="text-muted" style={{ fontSize: '1rem' }}>
              Configure your preferences to optimize your task management experience
            </p>
          </div>

          {saveStatus === 'success' && (
            <Alert
              variant="success"
              onClose={() => setSaveStatus(null)}
              dismissible
              className="mb-5"
            >
              Settings saved successfully!
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            {/* General Settings */}
            <h2 className="mb-3" style={{ fontSize: '1.25rem', fontWeight: '600' }}>
              General Settings
            </h2>
            <Card className="shadow-sm mb-5 border-0" style={{ borderRadius: '12px' }}>
              <Card.Body className="p-4">
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>Theme</Form.Label>
                  <Form.Check
                    type="switch"
                    id="theme-switch"
                    label={darkMode ? 'Dark Mode' : 'Light Mode'}
                    checked={darkMode}
                    onChange={() => setDarkMode(!darkMode)}
                    disabled={isTransitioning}
                    aria-label="Toggle theme"
                  />
                  <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                    Toggle between light and dark themes for better visibility.
                  </Form.Text>
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>Language</Form.Label>
                  <Form.Select
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    disabled={isTransitioning}
                    style={{ borderRadius: '6px' }}
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </Form.Select>
                  <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                    Select your preferred interface language.
                  </Form.Text>
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>Time Zone</Form.Label>
                  <Form.Select
                    name="timeZone"
                    value={formData.timeZone}
                    onChange={handleInputChange}
                    disabled={isTransitioning}
                    style={{ borderRadius: '6px' }}
                  >
                    <option>UTC</option>
                    <option>America/New_York (EST)</option>
                    <option>America/Los_Angeles (PST)</option>
                    <option>Europe/London (GMT)</option>
                  </Form.Select>
                  <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                    Set your local time zone for accurate scheduling.
                  </Form.Text>
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>Date Format</Form.Label>
                  <Form.Select
                    name="dateFormat"
                    value={formData.dateFormat}
                    onChange={handleInputChange}
                    disabled={isTransitioning}
                    style={{ borderRadius: '6px' }}
                  >
                    <option>MM/DD/YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </Form.Select>
                  <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                    Choose how dates are displayed in the app.
                  </Form.Text>
                </Form.Group>
              </Card.Body>
            </Card>

            {/* Notification Settings */}
            <h2 className="mb-3" style={{ fontSize: '1.25rem', fontWeight: '600' }}>
              Notification Settings
            </h2>
            <Card className="shadow-sm mb-5 border-0" style={{ borderRadius: '12px' }}>
              <Card.Body className="p-4">
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>Notification Preferences</Form.Label>
                  <Form.Check
                    type="checkbox"
                    id="email-task-updates"
                    name="emailTaskUpdates"
                    label="Email notifications for task updates"
                    checked={formData.emailTaskUpdates}
                    onChange={handleInputChange}
                    disabled={isTransitioning}
                    className="mb-2"
                  />
                  <Form.Check
                    type="checkbox"
                    id="email-deadlines"
                    name="emailDeadlines"
                    label="Email notifications for deadlines"
                    checked={formData.emailDeadlines}
                    onChange={handleInputChange}
                    disabled={isTransitioning}
                    className="mb-2"
                  />
                  <Form.Check
                    type="checkbox"
                    id="push-notifications"
                    name="pushNotifications"
                    label="Push notifications for urgent tasks"
                    checked={formData.pushNotifications}
                    onChange={handleInputChange}
                    disabled={isTransitioning}
                    className="mb-2"
                  />
                  <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                    Customize how you receive task-related alerts.
                  </Form.Text>
                </Form.Group>
              </Card.Body>
            </Card>

            {/* Security Settings */}
            <h2 className="mb-3" style={{ fontSize: '1.25rem', fontWeight: '600' }}>
              Security Settings
            </h2>
            <Card className="shadow-sm mb-5 border-0" style={{ borderRadius: '12px' }}>
              <Card.Body className="p-4">
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>Two-Factor Authentication</Form.Label>
                  <Form.Check
                    type="switch"
                    id="two-factor-auth"
                    name="twoFactorAuth"
                    label={formData.twoFactorAuth ? '2FA Enabled' : '2FA Disabled'}
                    checked={formData.twoFactorAuth}
                    onChange={handleInputChange}
                    disabled={isTransitioning}
                    aria-label="Toggle 2FA"
                  />
                  <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                    Enable two-factor authentication for enhanced account security.
                  </Form.Text>
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>Session Timeout</Form.Label>
                  <Form.Select
                    name="sessionTimeout"
                    value={formData.sessionTimeout}
                    onChange={handleInputChange}
                    disabled={isTransitioning}
                    style={{ borderRadius: '6px' }}
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="0">Never</option>
                  </Form.Select>
                  <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                    Automatically log out after a period of inactivity.
                  </Form.Text>
                </Form.Group>
              </Card.Body>
            </Card>

            {/* Action Buttons */}
            <div className="d-flex justify-content-end mt-5">
              <Button
                variant="outline-secondary"
                className="me-3"
                onClick={resetForm}
                disabled={isTransitioning}
                aria-label="Reset Changes"
                style={{ borderRadius: '6px', padding: '0.5rem 1.5rem' }}
              >
                Reset
              </Button>
              <Button
                variant="primary"
                type="submit"
                disabled={isTransitioning}
                aria-label="Save Changes"
                style={{ borderRadius: '6px', padding: '0.5rem 1.5rem' }}
              >
                Save Changes
              </Button>
            </div>
          </Form>
        </>
      )}
    </Container>
  );
});

const ProfilePage = memo(({ profile, isTransitioning }) => {
  const [localIsLoading, setLocalIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    fullName: profile.fullName || 'John Doe',
    username: profile.username || 'johndoe',
    email: profile.email || 'john@example.com',
    role: profile.role || 'Manager',
    organization: profile.organization || 'FlowBoard Inc.',
    location: profile.location || 'New York, NY',
    phoneNumber: profile.phoneNumber || '(123) 456-7890',
    department: profile.department || 'Project Management',
    bio: profile.bio || 'Experienced manager leading innovative projects.',
    preferredContact: profile.preferredContact || 'Email',
  });
  const [profileImage, setProfileImage] = useState(null); // State for image data URL
  const fileInputRef = useRef(null); // Ref for file input

  useEffect(() => {
    setLocalIsLoading(true);
    setTimeout(() => setLocalIsLoading(false), 1000); // Simulate loading delay
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfileImage(reader.result); // Store image as data URL
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click(); // Trigger file input click
  };

  const resetForm = () => {
    setFormData({
      fullName: profile.fullName || 'John Doe',
      username: profile.username || 'johndoe',
      email: profile.email || 'john@example.com',
      role: profile.role || 'Manager',
      organization: profile.organization || 'FlowBoard Inc.',
      location: profile.location || 'New York, NY',
      phoneNumber: profile.phoneNumber || '(123) 456-7890',
      department: profile.department || 'Project Management',
      bio: profile.bio || 'Experienced manager leading innovative projects.',
      preferredContact: profile.preferredContact || 'Email',
    });
    setProfileImage(null); // Reset image to null
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Profile updated:', formData, profileImage);
  };

  if (localIsLoading) {
    return (
      <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', margin: '0 auto' }}>
        <div
          className="skeleton"
          style={{
            height: '400px',
            borderRadius: '12px',
          backgroundColor: 'rgba(236,72,153,0.08)' // soft pink blur

          }}
        ></div>
      </Container>
    );
  }

  return (
    <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', margin: '0 auto' }}>
      <div className="mb-5">
        <h1 className="mb-2" style={{ fontSize: '2rem', fontWeight: '700' }}>
          <i className="bi bi-person-circle me-2"></i>Profile
        </h1>
        <p className="text-muted" style={{ fontSize: '1rem' }}>
          Manage your personal information and contact preferences
        </p>
      </div>

      <Row>
        <Col md={12}>
          <Card className="shadow-sm mb-5 border-0" style={{ borderRadius: '12px' }}>
            <Card.Body className="p-4">
              <Row>
                <Col md={4} className="text-center mb-4 mb-md-0">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid #7C3AED',
                      }}
                    />
                  ) : (
                    <i
                      className="bi bi-person-circle"
                      style={{ fontSize: '100px', color: 'var(--bs-primary, #7C3AED)' }}
                    ></i>
                  )}
                  <h4 className="mt-3">{formData.fullName}</h4>
                  <p className="text-muted">{formData.role}</p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    accept="image/*"
                    onChange={handleImageChange}
                    aria-label="Upload Profile Picture"
                  />
                  <Button
                    variant="outline-primary"
                    className="mt-2"
                    onClick={triggerFileInput}
                    disabled={isTransitioning}
                    aria-label="Change Profile Picture"
                    style={{ borderRadius: '6px' }}
                  >
                    Change Profile Picture
                  </Button>
                </Col>
                <Col md={8}>
                  <Form onSubmit={handleSubmit}>
                    <h2 className="mb-3" style={{ fontSize: '1.25rem', fontWeight: '600' }}>
                      Personal Information
                    </h2>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Full Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        placeholder="Enter full name"
                        aria-label="Full Name"
                        style={{ borderRadius: '6px' }}
                      />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Username
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        placeholder="Enter username"
                        aria-label="Username"
                        style={{ borderRadius: '6px' }}
                      />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Email
                      </Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        placeholder="Enter email"
                        aria-label="Email"
                        style={{ borderRadius: '6px' }}
                      />
                      <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Email updates will be sent to this address.
                      </Form.Text>
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Phone Number
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        placeholder="Enter phone number"
                        aria-label="Phone Number"
                        style={{ borderRadius: '6px' }}
                      />
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Organization
                      </Form.Label>
                      <Form.Select
                        name="organization"
                        value={formData.organization}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        aria-label="Organization"
                        style={{ borderRadius: '6px' }}
                      >
                        <option>FlowBoard Inc.</option>
                        <option>TechCorp Solutions</option>
                        <option>Innovate Systems</option>
                        <option>Global Analytics</option>
                      </Form.Select>
                      <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Select your organization.
                      </Form.Text>
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Role
                      </Form.Label>
                      <Form.Select
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        aria-label="Role"
                        style={{ borderRadius: '6px' }}
                      >
                        <option>Manager</option>
                        <option>Developer</option>
                        <option>Designer</option>
                        <option>Analyst</option>
                      </Form.Select>
                      <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Select your role within the organization.
                      </Form.Text>
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Department
                      </Form.Label>
                      <Form.Select
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        aria-label="Department"
                        style={{ borderRadius: '6px' }}
                      >
                        <option>Project Management</option>
                        <option>Development</option>
                        <option>Design</option>
                        <option>Marketing</option>
                      </Form.Select>
                      <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Select your department.
                      </Form.Text>
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Location
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        placeholder="Enter location"
                        aria-label="Location"
                        style={{ borderRadius: '6px' }}
                      />
                      <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Your office or remote work location.
                      </Form.Text>
                    </Form.Group>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Bio
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="bio"
                        value={formData.bio}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        placeholder="Tell us about yourself"
                        aria-label="Bio"
                        style={{ borderRadius: '6px' }}
                      />
                      <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                        A brief description about yourself (max 200 characters).
                      </Form.Text>
                    </Form.Group>
                    <h2 className="mb-3 mt-5" style={{ fontSize: '1.25rem', fontWeight: '600' }}>
                      Contact Preferences
                    </h2>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '1rem', fontWeight: '500' }}>
                        Preferred Contact Method
                      </Form.Label>
                      <Form.Select
                        name="preferredContact"
                        value={formData.preferredContact}
                        onChange={handleInputChange}
                        disabled={isTransitioning}
                        aria-label="Preferred Contact Method"
                        style={{ borderRadius: '6px' }}
                      >
                        <option>Email</option>
                        <option>Phone</option>
                        <option>Slack</option>
                        <option>Microsoft Teams</option>
                      </Form.Select>
                      <Form.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Choose how you prefer to be contacted for updates.
                      </Form.Text>
                    </Form.Group>

                    <div className="d-flex justify-content-end mt-5">
                      <Button
                        variant="outline-secondary"
                        className="me-3"
                        onClick={resetForm}
                        disabled={isTransitioning}
                        aria-label="Reset Changes"
                        style={{ borderRadius: '6px', padding: '0.5rem 1.5rem' }}
                      >
                        Reset
                      </Button>
                      <Button
                        variant="primary"
                        type="submit"
                        disabled={isTransitioning}
                        aria-label="Save Changes"
                        style={{ borderRadius: '6px', padding: '0.5rem 1.5rem' }}
                      >
                        Save Changes
                      </Button>
                    </div>
                  </Form>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
});

const LogoutPage = memo(({ darkMode, isTransitioning, handleNavClick, navigate }) => {
  const [localIsLoading, setLocalIsLoading] = useState(true);

  useEffect(() => {
    setLocalIsLoading(true);
    setTimeout(() => setLocalIsLoading(false), 1000); // Simulate loading delay
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser'); // Clear logged-in user
    navigate('/'); // Redirect to login
  };

  return (
    <Container fluid className="main-content animate-fade-in" style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      {localIsLoading ? (
        <div
          className="skeleton"
          style={{
            height: '400px',
            borderRadius: '12px',
backgroundColor: 'rgba(233, 133, 183, 0.08)' // soft pink blur

          }}
        ></div>
      ) : (
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
              <Card.Body className="p-4 text-center">
                <h2 className="mb-3" style={{ fontSize: '1.75rem', fontWeight: '600' }}>
                  <i className="bi bi-box-arrow-right icon-margin" style={{ color: '#e268c2ff' }}></i>
                  Log Out of FlowBoard
                </h2>
                <p className="text-muted mb-4" style={{ fontSize: '1rem' }}>
                  Are you sure you want to log out? You'll need to sign in again to access FlowBoard.
                </p>
                <div className="d-flex justify-content-center gap-3">
                  <Button
                    variant="primary"
                    onClick={handleLogout} // Updated to call handleLogout
                    disabled={isTransitioning}
                    style={{ borderRadius: '6px', padding: '0.5rem 1.5rem', backgroundColor: '#ec4899', borderColor: "#ec4899" }}
                    aria-label="Confirm Logout"
                  >
                    Confirm Logout
                  </Button>
                  <Button
                    variant="outline-secondary"
                    onClick={() => handleNavClick('dashboard')}
                    disabled={isTransitioning}
                    style={{ borderRadius: '6px', padding: '0.5rem 1.5rem' }}
                    aria-label="Cancel Logout"
                  >
                    Cancel
                  </Button>
                </div>
                <p className="text-muted mt-4" style={{ fontSize: '0.875rem' }}>
                  FlowBoard © 2025. Securely manage your projects and tasks.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
});

const ChatBox = memo(({ showChat, setShowChat, darkMode, isTransitioning, showFeedback }) => {
const [messages, setMessages] = useState(() => {
  const savedMessages = localStorage.getItem('chatMessages');
  return savedMessages ? JSON.parse(savedMessages) : [];
});
  
const [newMessage, setNewMessage] = useState('');
useEffect(() => {
  localStorage.setItem('chatMessages', JSON.stringify(messages));
}, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
const currentUser = JSON.parse(localStorage.getItem('loggedInUser'))?.username || 'You';
setMessages([...messages, `${currentUser}: ${newMessage}`]);
      setNewMessage('');
    } else {
      showFeedback('Message cannot be empty.', 'danger');
    }
  };

  return (
    <div className={`chat-box ${showChat ? 'open' : ''}`} style={{ maxHeight: '400px' }}>
      <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
        <Card.Header className="d-flex justify-content-between align-items-center">
          <Card.Title className="mb-0">Team Chat</Card.Title>
          <Button variant="link" onClick={() => setShowChat(false)} aria-label="Close Chat"><i className="bi bi-x-lg"></i></Button>
        </Card.Header>
        <Card.Body className="chat-panel">
          {messages.map((msg, index) => (
            <div key={index} className="chat-message">{msg}</div>
          ))}
        </Card.Body>
        <Card.Footer>
          <InputGroup className="chat-input-group">
            <Form.Control
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              disabled={isTransitioning}
              className="chat-input-field"
              aria-label="Chat Message"
            />
            <Button
              variant="primary"
              onClick={handleSendMessage}
              disabled={isTransitioning || !newMessage.trim()}
              className="chat-send-button"
              aria-label="Send Message"
            >
              <i className="bi bi-send"></i>
            </Button>
          </InputGroup>
        </Card.Footer>
      </Card>
    </div>
  );
});

function ManagerDashboard() {
  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = localStorage.getItem('currentPage');
    return savedPage ? savedPage : 'dashboard';
  });
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('darkMode');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  const [notifications, setNotifications] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [todoItems, setTodoItems] = useState([]);
  
  const navigate = useNavigate();
  const [newTask, setNewTask] = useState({ taskName: '', description: '', priority: 'Medium', status: 'To Do', dueDate: '', assignedEmployee: '', projectId: '' });
  const [newTodo, setNewTodo] = useState('');
  const [chartData, setChartData] = useState(null);
  const [trendsData, setTrendsData] = useState(null);
  const [workloadData, setWorkloadData] = useState(null);
  const [kpiData, setKpiData] = useState({});
  const [taskFilter, setTaskFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'taskName', direction: 'asc' });
  const [projects, setProjects] = useState([]);
  const [collaborationNotes, setCollaborationNotes] = useState([]);
  const [showChat, setShowChat] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showTodoModal, setShowTodoModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVariant, setToastVariant] = useState('success');
  const [users, setUsers] = useState([]);
  const [profile, setProfile] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [showProjects, setShowProjects] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null); 
  const [showTaskEditModal, setShowTaskEditModal] = useState(false);
  const [editTask, setEditTask] = useState({});
  const [selectedProjectFilter, setSelectedProjectFilter] = useState(null);
  const chartRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.documentElement.setAttribute('data-bs-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('currentPage', currentPage);
  }, [currentPage]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const initialTasks = useMemo(() => [
    { id: 1, taskName: 'Develop Frontend', description: 'Build UI components', priority: 'High', status: 'In Progress', isCompleted: false, dueDate: '2025-10-10', assignedEmployee: 'Sarah Smith', projectId: 1, workDone: 'Implemented UI with React' },
    { id: 2, taskName: 'Implement Backend', description: 'Set up API endpoints', priority: 'Medium', status: 'To Do', isCompleted: false, dueDate: '2025-10-15', assignedEmployee: 'John Doe', projectId: 1, workDone: '' },
    { id: 3, taskName: 'Test API', description: 'Run integration tests', priority: 'Low', status: 'Done', isCompleted: true, dueDate: '2025-10-05', assignedEmployee: 'Sarah Smith', projectId: 2, workDone: 'Tests passed' }
  ], []);

  const initialProjects = useMemo(() => [
    { id: 1, projectName: 'SaaS App', manager: 'John Doe', description: 'Build platform with advanced features for user management and analytics.', progress: 60, dueDate: '2025-12-31', startDate: '2025-10-01', status: 'Active', teamMembers: ['John Doe', 'Sarah Smith'] },
    { id: 2, projectName: 'E-commerce', manager: 'Sarah Smith', description: 'Develop an online store with payment integration and inventory tracking.', progress: 40, dueDate: '2025-11-30', startDate: '2025-10-01', status: 'Active', teamMembers: ['Sarah Smith'] }
  ], []);

  useEffect(() => {
    try {
      setIsLoading(true);
      setNotifications([
        { message: 'Sarah finished task X', timestamp: '2h ago', type: 'task_completed' },
        { message: 'Ali updated task Y', timestamp: '4h ago', type: 'task_updated' },
        { message: 'New project assigned', timestamp: '1d ago', type: 'project_assigned' },
        { message: 'Task overdue', timestamp: '1d ago', type: 'task_overdue' },
        { message: 'Ali helped Emma on Task 1', timestamp: '2d ago', type: 'collaboration' },
        { message: 'John reviewed Task 2', timestamp: '3d ago', type: 'collaboration' }
      ]);
      setTasks(initialTasks);
      setTodoItems([
        { id: 1, note: 'Call client', isCompleted: false, createdDate: '2025-10-04' },
        { id: 2, note: 'Review budget', isCompleted: true, createdDate: '2025-10-03' },
        { id: 3, note: 'Prepare meeting slides', isCompleted: false, createdDate: '2025-10-02' }
      ]);
      setProjects(initialProjects);
      setCollaborationNotes([
        { note: 'Ali helped Emma on Task 1', user: 'Ali', timestamp: '2d ago' },
        { note: 'John reviewed Task 2', user: 'John', timestamp: '3d ago' }
      ]);
      setUsers([
        { id: 1, username: 'johndoe', fullName: 'John Doe', role: 'Manager', email: 'john@example.com' },
        { id: 2, username: 'sarah', fullName: 'Sarah Smith', role: 'Employee', email: 'sarah@example.com' }
      ]);
      setProfile({ username: 'johndoe', fullName: 'John Doe', email: 'john@example.com', role: 'Manager' });
      setIsLoading(false);
    } catch (error) {
      console.error('Error in initial data setup:', error);
    }
  }, [initialTasks, initialProjects]);

  useEffect(() => {
    const filteredTasks = selectedProjectFilter ? tasks.filter(t => t.projectId === selectedProjectFilter) : tasks;
    const completedTasks = filteredTasks.filter(t => t.isCompleted);
    const dates = completedTasks.map(t => t.dueDate).sort();
    const uniqueDates = [...new Set(dates)];
    const trendsCounts = uniqueDates.map(d => completedTasks.filter(t => t.dueDate === d).length);
    const trends = completedTasks.length > 0 ? {
      labels: uniqueDates,
      datasets: [{
        label: 'Tasks Completed',
        data: trendsCounts,

        fill: true
      }]
    } : null;
    setTrendsData(trends);
    setChartData({
      labels: ['To Do', 'In Progress', 'Done'],
      datasets: [{ label: 'Tasks', data: [
        filteredTasks.filter(t => t.status === 'To Do').length,
        filteredTasks.filter(t => t.status === 'In Progress').length,
        filteredTasks.filter(t => t.status === 'Done').length
      ], backgroundColor: ["#ec4899", "#f9a8d4", "#fbcfe8"],
borderColor: "#ec4899",
}]
    });
    const workloadCounts = filteredTasks.reduce((acc, task) => {
      if (!task.isCompleted) {
        acc[task.assignedEmployee] = (acc[task.assignedEmployee] || 0) + 1;
      }
      return acc;
    }, {});
    setWorkloadData({
      labels: Object.keys(workloadCounts),
      datasets: [{
        label: 'Tasks',
        data: Object.values(workloadCounts),
        backgroundColor: Object.values(workloadCounts).map(count => count > 3 ? '#E5E7EB' : '#d855baff'),
        borderColor: '#5B21B6',
        borderWidth: 1
      }]
    });
    setKpiData({
      totalTasks: filteredTasks.length,
      completed: filteredTasks.filter(t => t.isCompleted).length,
      inProgress: filteredTasks.filter(t => t.status === 'In Progress').length,
      overdue: filteredTasks.filter(t => new Date(t.dueDate) < new Date() && !t.isCompleted).length,
      activeProjects: selectedProjectFilter ? 1 : projects.length
    });
  }, [tasks, projects, selectedProjectFilter]);

  const showFeedback = (message, variant = 'success') => {
    setToastMessage(message);
    setToastVariant(variant);
    setShowToast(true);
  };

  const debouncedSetTaskFilter = useCallback(_.debounce((value) => {
    setTaskFilter(value);
  }, 400), []);

  const handleAddTask = useCallback((e) => {
    e.preventDefault();
    if (newTask.taskName && newTask.assignedEmployee && newTask.projectId) {
      const dueDateString = newTask.dueDate ? new Date(newTask.dueDate).toISOString().split('T')[0] : '';
      setTasks([...tasks, { ...newTask, id: tasks.length + 1, isCompleted: false, workDone: '', dueDate: dueDateString }]);
      setNewTask({ taskName: '', description: '', priority: 'Medium', status: 'To Do', dueDate: '', assignedEmployee: '', projectId: '' });
      setShowTaskModal(false);
      showFeedback('Task added successfully!');
    } else {
      showFeedback('Please fill in required fields.', 'danger');
    }
  }, [newTask, tasks]);

  const handleEditTask = useCallback((e) => {
    e.preventDefault();
    const dueDateString = editTask.dueDate ? new Date(editTask.dueDate).toISOString().split('T')[0] : '';
    setTasks(tasks.map(t => t.id === editTask.id ? { ...editTask, dueDate: dueDateString } : t));
    setShowTaskEditModal(false);
    showFeedback('Task updated successfully!');
  }, [editTask, tasks]);

  const handleDeleteTask = useCallback((id) => {
    setTasks(tasks.filter(t => t.id !== id));
    showFeedback('Task deleted successfully!');
  }, [tasks]);

  const handleAddTodo = useCallback((e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      setTodoItems([...todoItems, { id: todoItems.length + 1, note: newTodo, isCompleted: false, createdDate: new Date().toISOString().split('T')[0] }]);
      setNewTodo('');
      setShowTodoModal(false);
      showFeedback('Reminder added successfully!');
    } else {
      showFeedback('Please enter a reminder.', 'danger');
    }
  }, [newTodo, todoItems]);

const handleNavClick = useCallback((page, projectId = null, taskId = null, userId = null) => {
  setCurrentPage(page);
  setSelectedProjectId(projectId);
  setSelectedTaskId(taskId);
  setSelectedUserId(userId);
}, []);

  const handleToggleTask = useCallback((id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  }, [tasks]);

  const handleToggleTodo = useCallback((id) => {
    setTodoItems(todoItems.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  }, [todoItems]);

  const handleSort = useCallback((key) => {
    const direction = sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    setSortConfig({ key, direction });
  }, [sortConfig]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      return task.taskName.toLowerCase().includes(taskFilter.toLowerCase()) &&
             (statusFilter === 'All' || task.status === statusFilter) &&
             (selectedProjectId === null || task.projectId === selectedProjectId);
    });
  }, [tasks, taskFilter, statusFilter, selectedProjectId]);

  const sortedTasks = useMemo(() => {
    let sortableTasks = [...filteredTasks];
    if (sortConfig.key) {
      sortableTasks.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableTasks;
  }, [filteredTasks, sortConfig]);

  const dashboardFilteredTasks = useMemo(() => selectedProjectFilter ? tasks.filter(t => t.projectId === selectedProjectFilter) : tasks, [tasks, selectedProjectFilter]);

  const dashboardFilteredProjects = useMemo(() => selectedProjectFilter ? projects.filter(p => p.id === selectedProjectFilter) : projects, [projects, selectedProjectFilter]);

  const upcomingDeadlines = useMemo(() => {
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    const taskDeadlines = dashboardFilteredTasks
      .filter(task => {
        const due = new Date(task.dueDate);
        return due >= today && due <= nextWeek && task.status !== 'Done';
      })
      .map(task => ({ ...task, type: 'task' }));
    const projectDeadlines = dashboardFilteredProjects
      .filter(project => {
        const due = new Date(project.dueDate);
        return due >= today && due <= nextWeek;
      })
      .map(project => ({ ...project, type: 'project' }));
    return [...taskDeadlines, ...projectDeadlines].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }, [dashboardFilteredTasks, dashboardFilteredProjects]);

return (
    <ErrorBoundary>
      <div className="app-wrapper">
        <Offcanvas show={true} className="sidebar" responsive="lg">
          <Offcanvas.Header className="sidebar-header">
            <Offcanvas.Title className="sidebar-text text-lg font-semibold">Menu</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body style={{flex: '1 0 auto'}}>
            <Nav className="flex-column">
              {[
                { href: 'dashboard', icon: 'bi-house-door', text: 'Dashboard' },
                { href: 'projects', icon: 'bi-briefcase', text: 'Projects', isToggle: true }
              ].map(link => (
                <OverlayTrigger
                  key={link.href}
                  placement="right"
                  overlay={<Tooltip>{link.text}</Tooltip>}
                >
                  <Nav.Link
                    onClick={() => link.isToggle ? setShowProjects(!showProjects) : handleNavClick(link.href)}
                    className={`nav-link ${currentPage === link.href ? 'active' : ''}`}
                    disabled={isTransitioning}
                    aria-label={link.text}
                  >
                    <i className={`bi ${link.icon} icon-margin`}></i>
                    {link.text}
                    {link.isToggle && <i className="bi bi-chevron-down ms-2"></i>}
                  </Nav.Link>
                </OverlayTrigger>
              ))}
              {showProjects && projects.map(project => (
                <OverlayTrigger
                  key={project.id}
                  placement="right"
                  overlay={<Tooltip>{project.projectName}</Tooltip>}
                >
                  <Nav.Link
                    onClick={() => handleNavClick('project-detail', project.id)}
                    className={`nav-link project-link ${selectedProjectId === project.id && currentPage === 'project-detail' ? 'active' : ''}`}
                    disabled={isTransitioning}
                    aria-label={project.projectName}
                    style={{ paddingLeft: '2rem' }} // Added indentation
                  >
                    <i className="bi bi-briefcase icon-margin"></i>{project.projectName}
                  </Nav.Link>
                </OverlayTrigger>
              ))}
              {[
                { href: 'tasks', icon: 'bi-list-task', text: 'Tasks' },
                { href: 'reports', icon: 'bi-bar-chart', text: 'Reports' },
                { href: 'team', icon: 'bi-people', text: 'Team' },
                { href: 'settings', icon: 'bi-gear', text: 'Settings' },
                { href: 'profile', icon: 'bi-person', text: 'Profile' },
                { href: 'logout', icon: 'bi-box-arrow-right', text: 'Logout' }
              ].map(link => (
                <OverlayTrigger
                  key={link.href}
                  placement="right"
                  overlay={<Tooltip>{link.text}</Tooltip>}
                >
                  <Nav.Link
                    onClick={() => handleNavClick(link.href)}
                    className={`nav-link ${currentPage === link.href ? 'active' : ''}`}
                    disabled={isTransitioning}
                    aria-label={link.text}
                  >
                    <i className={`bi ${link.icon} icon-margin`}></i>{link.text}
                  </Nav.Link>
                </OverlayTrigger>
              ))}
            </Nav>
          </Offcanvas.Body>
        </Offcanvas>

        <div className="flex-grow-1 main-content mb-8" >
          <Navbar bg="custom" variant="dark" expand="lg" fixed="top" className="navbar bg-gradient-to-r from-pink-500 to-pink-300">
            <Container fluid>
              {/* Logo + FlowBoard (homepage style) */}
<Navbar.Brand className="p-0-3">
  <div
    role="button"
    tabIndex={0}
    onClick={() => {}}
    className="group flex items-center gap-3 cursor-pointer select-none transform transition-transform duration-200 ease-out"
    aria-label="FlowBoard home"
  >
    {/* gradient square with Zap icon */}
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent transform transition-transform duration-200 group-hover:scale-105">
      <Zap className="h-5 w-5 text-white" />
    </div>

    {/* brand text — scales a bit on hover like homepage */}
    <span className="font-sans text-xl font-bold text-foreground transform transition-transform duration-200 group-hover:scale-105">
      FlowBoard
    </span>
  </div>
</Navbar.Brand>

              <Form className="d-flex ms-auto me-1">
                <Form.Group className="me-2" style={{ width: '300px' }}>
                  <Form.Control
                    type="search"
                    placeholder="Search my tasks or projects..."
                    className="rounded-pill"
                    onChange={(e) => debouncedSetTaskFilter(e.target.value)}
                    disabled={isTransitioning}
                    aria-label="Search"
                  />
                </Form.Group>
              </Form>
             <Nav className="me-3">   {/* pulls icons slightly left */}

                <NavDropdown
                  title={<i className="bi bi-bell nav-text"></i>}
                  id="notifications-dropdown"
                  align="end"
                  className="nav-text"
                >
                  {notifications.slice(0, 5).map((notif, index) => (
                    <NavDropdown.Item key={index}>
                      <i className={`bi ${notif.type === 'task_completed' ? 'bi-check-circle' : notif.type === 'task_overdue' ? 'bi-exclamation-triangle' : notif.type === 'collaboration' ? 'bi-chat-dots' : 'bi-info-circle'} icon-margin`}></i>
                      {notif.message} <small className="text-muted">({notif.timestamp})</small>
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
                <Button variant="link" onClick={() => setDarkMode(!darkMode)} className="p-2 nav-text" disabled={isTransitioning} aria-label="Toggle theme">
                  <i className={darkMode ? 'bi bi-brightness-high' : 'bi bi-moon'}></i>
                </Button>
                <NavDropdown title={<i className="bi bi-person-circle nav-text"></i>} id="profile-dropdown" align="end" className="nav-text">
                  <NavDropdown.Item onClick={() => handleNavClick('profile')} disabled={isTransitioning}><i className="bi bi-person icon-margin"></i>View Profile</NavDropdown.Item>
                  <NavDropdown.Item onClick={() => handleNavClick('logout')} disabled={isTransitioning}><i className="bi bi-box-arrow-right icon-margin"></i>Logout</NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </Container>
          </Navbar>

          {currentPage === 'dashboard' && (
            <DashboardPage
              isLoading={isLoading}
              profile={profile}
              selectedProjectFilter={selectedProjectFilter}
              setSelectedProjectFilter={setSelectedProjectFilter}
              projects={projects}
              todoItems={todoItems}
              handleToggleTodo={handleToggleTodo}
              isTransitioning={isTransitioning}
              setShowTaskModal={setShowTaskModal}
              setShowTodoModal={setShowTodoModal}
              notifications={notifications}
              upcomingDeadlines={upcomingDeadlines}
              workloadData={workloadData}
              currentPage={currentPage}
              darkMode={darkMode}
              chartData={chartData}
              trendsData={trendsData}
              dashboardFilteredProjects={dashboardFilteredProjects}
              handleNavClick={handleNavClick}
              kpiData={kpiData}
            />
          )}
          {currentPage === 'projects' && (
            <ProjectsPage
              isLoading={isLoading}
              projects={projects}
              darkMode={darkMode}
              selectedProjectId={selectedProjectId}
              currentPage={currentPage}
              handleNavClick={handleNavClick}
              tasks={tasks}
              isTransitioning={isTransitioning}
              showProjects={showProjects}
              setShowProjects={setShowProjects}
            />
          )}
          {currentPage === 'tasks' && (
            <TasksPage
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              sortedTasks={sortedTasks}
              handleSort={handleSort}
              sortConfig={sortConfig}
              handleNavClick={handleNavClick}
              setEditTask={setEditTask}
              setShowTaskEditModal={setShowTaskEditModal}
              handleDeleteTask={handleDeleteTask}
              isTransitioning={isTransitioning}
            />
          )}
          {currentPage === 'task-work' && (
            <TaskWorkPage
              tasks={tasks}
              selectedTaskId={selectedTaskId}
              handleNavClick={handleNavClick}
              isLoading={isLoading}
              darkMode={darkMode}
            />
          )}
          {currentPage === 'project-detail' && (
            <ProjectDetailPage
              isTransitioning={isTransitioning}
              projects={projects}
              selectedProjectId={selectedProjectId}
              handleNavClick={handleNavClick}
            />
          )}
          {currentPage === 'reports' && (
            <ReportsPage
              projects={projects}
              tasks={tasks}
              chartRef={chartRef}
              darkMode={darkMode}
            />
          )}
          {currentPage === 'team' && (
            <TeamPage
              projects={projects}
              users={users}
              isTransitioning={isTransitioning}
              handleNavClick={handleNavClick}
            />
          )}
          {currentPage === 'settings' && (
            <SettingsPage
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              isTransitioning={isTransitioning}
            />
          )}
          {currentPage === 'profile' && (
            <ProfilePage
              profile={profile}
              isTransitioning={isTransitioning}
            />
          )}
          {currentPage === 'logout' && (
            <LogoutPage
              darkMode={darkMode}
              isTransitioning={isTransitioning}
              handleNavClick={handleNavClick}
              navigate={navigate}
              
            />
          )}
          {currentPage === 'user-profile' && (
            <UserProfilePage
              user={users.find(u => u.id === selectedUserId)}
              handleNavClick={handleNavClick}
              isTransitioning={isTransitioning}
            />
          )}

          <ChatBox
            showChat={showChat}
            setShowChat={setShowChat}
            darkMode={darkMode}
            isTransitioning={isTransitioning}
            showFeedback={showFeedback}
          />

          {!showChat && <Button
            className="chat-toggle primary-bg"
            onClick={() => setShowChat(!showChat)}
            disabled={isTransitioning}
            style={{ borderRadius: '50%', width: '60px', height: '60px', padding: '0', lineHeight: '60px', textAlign: 'center' }}
            aria-label={showChat ? 'Close Chat' : 'Open Chat'}
          >
            <i className="bi bi-chat-dots"></i>
          </Button>}

          <ToastContainer position="top-end" className="p-3">
            <Toast
              show={showToast}
              onClose={() => setShowToast(false)}
              delay={3000}
              autohide
              bg={toastVariant}
            >
              <Toast.Header>
                <strong className="me-auto">{toastVariant === 'success' ? 'Success' : 'Error'}</strong>
              </Toast.Header>
              <Toast.Body className={toastVariant === 'success' ? 'text-dark' : 'text-white'}>{toastMessage}</Toast.Body>
            </Toast>
          </ToastContainer>

          <Modal show={showTaskModal} onHide={() => setShowTaskModal(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Add New Task</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form onSubmit={handleAddTask}>
                <Form.Group className="mb-3">
                  <Form.Label>Task Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter task name..."
                    value={newTask.taskName}
                    onChange={(e) => setNewTask({ ...newTask, taskName: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Task Name"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Enter task description..."
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Description"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Priority</Form.Label>
                  <Form.Select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Priority"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Due Date</Form.Label>
                  <DatePicker
                    selected={newTask.dueDate ? new Date(newTask.dueDate) : null}
                    onChange={(date) => setNewTask({ ...newTask, dueDate: date })}
                    dateFormat="yyyy-MM-dd"
                    className="form-control"
                    disabled={isTransitioning}
                    aria-label="Due Date"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Assigned Employee</Form.Label>
                  <Form.Select
                    value={newTask.assignedEmployee}
                    onChange={(e) => setNewTask({ ...newTask, assignedEmployee: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Assigned Employee"
                  >
                    <option value="">Select Employee</option>
                    {users.map(user => (
                      <option key={user.id} value={user.fullName}>{user.fullName}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Project</Form.Label>
                  <Form.Select
                    value={newTask.projectId}
                    onChange={(e) => setNewTask({ ...newTask, projectId: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Project"
                  >
                    <option value="">Select Project</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>{project.projectName}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Button variant="primary" type="submit" className="primary-bg" disabled={isTransitioning} aria-label="Submit Task">
                  Submit
                </Button>
              </Form>
            </Modal.Body>
          </Modal>

          <Modal show={showTaskEditModal} onHide={() => setShowTaskEditModal(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Edit Task</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form onSubmit={handleEditTask}>
                <Form.Group className="mb-3">
                  <Form.Label>Task Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter task name..."
                    value={editTask.taskName || ''}
                    onChange={(e) => setEditTask({ ...editTask, taskName: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Task Name"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Enter task description..."
                    value={editTask.description || ''}
                    onChange={(e) => setEditTask({ ...editTask, description: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Description"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Priority</Form.Label>
                  <Form.Select
                    value={editTask.priority || 'Medium'}
                    onChange={(e) => setEditTask({ ...editTask, priority: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Priority"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Control plaintext readOnly defaultValue={editTask.status} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Due Date</Form.Label>
                  <DatePicker
                    selected={editTask.dueDate ? new Date(editTask.dueDate) : null}
                    onChange={(date) => setEditTask({ ...editTask, dueDate: date })}
                    dateFormat="yyyy-MM-dd"
                    className="form-control"
                    disabled={isTransitioning}
                    aria-label="Due Date"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Assigned Employee</Form.Label>
                  <Form.Select
                    value={editTask.assignedEmployee || ''}
                    onChange={(e) => setEditTask({ ...editTask, assignedEmployee: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Assigned Employee"
                  >
                    <option value="">Select Employee</option>
                    {users.map(user => (
                      <option key={user.id} value={user.fullName}>{user.fullName}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Project</Form.Label>
                  <Form.Select
                    value={editTask.projectId || ''}
                    onChange={(e) => setEditTask({ ...editTask, projectId: e.target.value })}
                    disabled={isTransitioning}
                    aria-label="Project"
                  >
                    <option value="">Select Project</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>{project.projectName}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Button variant="primary" type="submit" className="primary-bg" disabled={isTransitioning} aria-label="Update Task">
                  Update
                </Button>
              </Form>
            </Modal.Body>
          </Modal>

          <Modal show={showTodoModal} onHide={() => setShowTodoModal(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Add New Reminder</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form onSubmit={handleAddTodo}>
                <Form.Group className="mb-3">
                  <Form.Label>Reminder</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter reminder..."
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    disabled={isTransitioning}
                    aria-label="Reminder"
                  />
                </Form.Group>
                <Button variant="primary" type="submit" className="primary-bg" disabled={isTransitioning} aria-label="Submit Reminder">
                  Submit
                </Button>
              </Form>
            </Modal.Body>
          </Modal>

<footer
  style={{
    background: "linear-gradient(to right, #ec4899, #f472b6)",
    color: "white",
    padding: "1.5rem 0", // Thinner footer

    textAlign: "center",
    borderTop: "1px solid #e0e0e0", // Small grey border for separation
  }}
>
  <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
    <div
      style={{
        display: "grid",
        gap: "3rem",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      }}
    >
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "2rem",
              height: "2rem",
              borderRadius: "0.5rem",
              background: "linear-gradient(to bottom right, #ec4899, #f472b6)",
            }}
          >
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span style={{ fontFamily: "Geist, sans-serif", fontWeight: 700, fontSize: "1rem" }}>
            FlowBoard
          </span>
        </div>
        <p
          style={{
            fontFamily: "Geist, sans-serif",
            fontSize: "0.9rem",
            color: "rgba(255,255,255,0.8)",
            maxWidth: "260px",
          }}
        >
          Streamline collaboration and boost productivity with FlowBoard.
        </p>
      </div>

      {[{ title: "Product", links: ["Features", "Pricing", "Security", "Roadmap"] }, { title: "Company", links: ["About", "Blog", "Careers", "Contact"] }, { title: "Resources", links: ["Documentation", "API Docs", "Help Center", "Community"] }].map((section, index) => (
        <div key={index}>
          <h3
            style={{
              fontFamily: "Geist, sans-serif",
              fontWeight: 600,
              fontSize: "1.25rem", // Increased size for headings
              marginBottom: "1rem",
              textTransform: "uppercase",
              color: "#000", // Black color for the headings
            }}
          >
            {section.title}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {section.links.map((link, idx) => (
              <a
                key={idx}
                href="#"
                style={{
                  fontFamily: "Geist, sans-serif",
                  fontSize: "1rem", // Adjusted size for links
                  color: "rgba(255,255,255,0.8)",
                  textDecoration: "none", // No underline by default
                  transition: "color 0.3s ease, text-decoration 0.3s ease", // Smooth transition for hover
                  display: "block", // Block level for better spacing
                  marginBottom: "0.5rem", // Spacing between links
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseOut={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.8)")}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* Fix grey line between links and copyright text */}
    <div
      style={{
        borderTop: "1px solid #e0e0e0", // Smaller, smooth grey line
        marginTop: "2rem",
        paddingTop: "1rem",
      }}
    >
      <p
        style={{
          textAlign: "center",
          fontFamily: "Geist, sans-serif",
          fontSize: "0.9rem",
          color: "rgba(255, 255, 255, 0.8)",
        }}
      >
        © 2025 FlowBoard. All rights reserved.
      </p>
    </div>
  </div>
</footer>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default ManagerDashboard;