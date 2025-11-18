 const employee = [
  {
    "id": "emp001",
    "email": "john.doe@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Prepare daily sales report",
        "description": "Compile and format the sales data for the previous day.",
        "date": "2025-11-17",
        "category": "Reporting",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Client follow-up emails",
        "description": "Send follow-up messages to clients with pending proposals.",
        "date": "2025-11-18",
        "category": "Communication",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Product feedback review",
        "description": "Analyse customer feedback for recent releases.",
        "date": "2025-11-19",
        "category": "Analysis",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },

  {
    "id": "emp002",
    "email": "emma.shah@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Design homepage banner",
        "description": "Create new promotional banner for Diwali sale.",
        "date": "2025-11-20",
        "category": "Design",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update social media calendar",
        "description": "Add posts for the next 10 days.",
        "date": "2025-11-21",
        "category": "Marketing",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team creative brainstorming",
        "description": "Discuss new ideas for upcoming campaign.",
        "date": "2025-11-22",
        "category": "Teamwork",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Fix design alignment issues",
        "description": "Resolve UI alignment inconsistencies in landing page.",
        "date": "2025-11-18",
        "category": "Design",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },

  {
    "id": "emp003",
    "email": "raj.verma@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Backend API optimization",
        "description": "Improve response time of user API.",
        "date": "2025-11-15",
        "category": "Development",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix login bug",
        "description": "Users unable to reset password, requires immediate fix.",
        "date": "2025-11-14",
        "category": "Bug Fix",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Write API documentation",
        "description": "Document the new order tracking APIs.",
        "date": "2025-11-20",
        "category": "Documentation",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Database cleanup",
        "description": "Remove unused test records from database.",
        "date": "2025-11-10",
        "category": "Database",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },

  {
    "id": "emp004",
    "email": "sara.khan@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Create onboarding checklist",
        "description": "Prepare checklist for new employees joining next week.",
        "date": "2025-11-12",
        "category": "HR",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Conduct employee survey",
        "description": "Collect feedback from employees about remote work policy.",
        "date": "2025-11-13",
        "category": "HR",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Prepare weekly attendance report",
        "description": "Compile attendance data for past 7 days.",
        "date": "2025-11-11",
        "category": "Reporting",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },

  {
    "id": "emp005",
    "email": "michael.lee@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Server health monitoring",
        "description": "Check CPU and memory usage of production servers.",
        "date": "2025-11-16",
        "category": "IT",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Security patch update",
        "description": "Install latest security patches on all internal systems.",
        "date": "2025-11-17",
        "category": "Security",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Network downtime analysis",
        "description": "Prepare a report on yesterday’s downtime issues.",
        "date": "2025-11-15",
        "category": "Networking",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Configure new monitoring tool",
        "description": "Set up dashboards and add system alerts.",
        "date": "2025-11-19",
        "category": "IT",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  }
];

const admin = [
  {
    "id": "admin001",
    "email": "admin@example.com",
    "password": "123"
  }
];

export const setLocalStorage = ()=>{
    localStorage.setItem('employee', JSON.stringify(employee));
    localStorage.setItem('admin', JSON.stringify(admin));
}

export const getLocalStorage = ()=>{
    const employee = JSON.parse(localStorage.getItem('employee'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    console.log(employee,admin) ;
     
}