export const kpiData = [
  { title: "Total Projects", value: "1,250", change: "+15.2%", changeType: "positive" },
  { title: "Funds Allocated", value: "₹50,000 Cr", change: "+8.5%", changeType: "positive" },
  { title: "Projects Completed", value: "820", change: "-2.1%", changeType: "negative" },
  { title: "Active Agencies", value: "350", change: "+5", changeType: "positive" },
];

export const projectStatusData = [
  { status: 'On Track', value: 750, fill: 'hsl(var(--chart-5))' },
  { status: 'Delayed', value: 280, fill: 'hsl(var(--chart-3))' },
  { status: 'Completed', value: 820, fill: 'hsl(var(--chart-2))' },
  { status: 'At Risk', value: 120, fill: 'hsl(var(--chart-4))' },
];

export const fundDistributionData = [
  { name: 'Infrastructure', value: 20000, fill: 'hsl(var(--chart-1))' },
  { name: 'Healthcare', value: 12000, fill: 'hsl(var(--chart-2))' },
  { name: 'Education', value: 8000, fill: 'hsl(var(--chart-3))' },
  { name: 'Social Welfare', value: 7000, fill: 'hsl(var(--chart-4))' },
  { name: 'Other', value: 3000, fill: 'hsl(var(--chart-5))' },
];

export const recentActivity = [
    { id: 'ACT-001', description: 'New project "Urban Renewal" approved for Delhi.', timestamp: '2 hours ago', type: 'approval' },
    { id: 'ACT-002', description: 'Fund disbursement of ₹5 Cr initiated for "Highway Expansion".', timestamp: '5 hours ago', type: 'fund' },
    { id: 'ACT-003', description: 'Risk alert: "Rural Electrification" project in UP is 15% behind schedule.', timestamp: '1 day ago', type: 'risk' },
    { id: 'ACT-004', description: 'Agency "InfraBuilders Ltd." submitted completion report for "Bridge Construction".', timestamp: '2 days ago', type: 'report' },
    { id: 'ACT-005', description: 'State of Maharashtra requested additional funds for "Water Supply Scheme".', timestamp: '3 days ago', type: 'request' },
];

export const projects = [
    { id: 'PROJ-001', name: 'Highway Expansion', agency: 'InfraBuilders Ltd.', status: 'On Track', progress: 75, startDate: '2023-01-15', endDate: '2025-01-15', fundsAllocated: 500, fundsUtilized: 350.5 },
    { id: 'PROJ-002', name: 'Rural Electrification', agency: 'PowerGrid Corp', status: 'At Risk', progress: 40, startDate: '2023-03-01', endDate: '2024-08-30', fundsAllocated: 300, fundsUtilized: 110.0 },
    { id: 'PROJ-003', name: 'Urban Renewal Delhi', agency: 'City Planners Inc.', status: 'Delayed', progress: 20, startDate: '2023-06-10', endDate: '2025-12-31', fundsAllocated: 800, fundsUtilized: 150.2 },
    { id: 'PROJ-004', name: 'Bridge Construction', agency: 'InfraBuilders Ltd.', status: 'Completed', progress: 100, startDate: '2022-02-20', endDate: '2023-11-30', fundsAllocated: 250, fundsUtilized: 245.8 },
    { id: 'PROJ-005', name: 'Water Supply Scheme', agency: 'Hydro Solutions', status: 'On Track', progress: 85, startDate: '2022-09-01', endDate: '2024-09-01', fundsAllocated: 400, fundsUtilized: 340.0 },
    { id: 'PROJ-006', name: 'Digital India Kiosks', agency: 'Tech Forward', status: 'On Track', progress: 90, startDate: '2023-04-01', endDate: '2024-06-01', fundsAllocated: 150, fundsUtilized: 135.0 },
    { id: 'PROJ-007', name: 'National Health Mission', agency: 'State Health Dept.', status: 'Delayed', progress: 55, startDate: '2022-11-10', endDate: '2025-05-20', fundsAllocated: 1200, fundsUtilized: 650.0 },
];

export const agencies = [
    { id: 'AGN-001', name: 'InfraBuilders Ltd.', location: 'Mumbai, MH', rating: 4.5, activeProjects: 2, contact: 'info@infrabuilders.com' },
    { id: 'AGN-002', name: 'PowerGrid Corp', location: 'Delhi, DL', rating: 4.2, activeProjects: 1, contact: 'contact@powergrid.com' },
    { id: 'AGN-003', name: 'City Planners Inc.', location: 'Delhi, DL', rating: 3.8, activeProjects: 1, contact: 'admin@cityplanners.com' },
    { id: 'AGN-004', name: 'Hydro Solutions', location: 'Chennai, TN', rating: 4.8, activeProjects: 1, contact: 'support@hydrosolutions.in' },
    { id: 'AGN-005', name: 'Tech Forward', location: 'Bengaluru, KA', rating: 4.1, activeProjects: 1, contact: 'hello@techforward.io' },
    { id: 'AGN-006', name: 'State Health Dept.', location: 'Lucknow, UP', rating: 3.5, activeProjects: 1, contact: 'grievance@up.health.gov' },
];

export const workers = [
    { id: 'WRK-001', agencyId: 'AGN-001', name: 'Suresh Patel', skills: 'Civil Engineer, Project Lead', assignedProject: 'PROJ-001', status: 'Active' },
    { id: 'WRK-002', agencyId: 'AGN-001', name: 'Priya Sharma', skills: 'Site Supervisor', assignedProject: 'PROJ-001', status: 'Active' },
    { id: 'WRK-003', agencyId: 'AGN-001', name: 'Rajesh Kumar', skills: 'Mason, Carpenter', assignedProject: null, status: 'Available' },
    { id: 'WRK-004', agencyId: 'AGN-002', name: 'Anjali Gupta', skills: 'Electrical Engineer', assignedProject: 'PROJ-002', status: 'Active' },
    { id: 'WRK-005', agencyId: 'AGN-003', name: 'Mohammed Khan', skills: 'Urban Planner', assignedProject: 'PROJ-003', status: 'Active' },
    { id: 'WRK-006', agencyId: 'AGN-001', name: 'Deepak Singh', skills: 'Heavy Machinery Operator', assignedProject: 'PROJ-001', status: 'Active' },
];

export const agencyKpiData = [
  { title: "Active Projects", value: "2", change: "+1", changeType: "positive" },
  { title: "Funds Utilized", value: "₹120 Cr", change: "+12%", changeType: "positive" },
  { title: "Completion Rate", value: "85%", change: "-5%", changeType: "negative" },
  { title: "Average Delay", value: "12 Days", change: "+2", changeType: "negative" },
];

export const grievances = [
    { id: 'GRV-001', projectId: 'PROJ-002', category: 'Project Delay', status: 'Pending', submittedOn: '2024-07-28', description: 'The rural electrification project in our village has been stalled for 3 months.' },
    { id: 'GRV-002', projectId: 'PROJ-003', category: 'Poor Quality of Work', status: 'In Review', submittedOn: '2024-07-27', description: 'The materials used for the new community hall are subpar and already showing cracks.' },
    { id: 'GRV-003', projectId: 'PROJ-005', category: 'Fund Misuse', status: 'Resolved', submittedOn: '2024-07-25', description: 'Funds allocated for water pipes were used for other purposes.' },
    { id: 'GRV-004', projectId: 'PROJ-001', category: 'Other', status: 'Pending', submittedOn: '2024-07-29', description: 'Heavy machinery from the highway project is causing damage to local roads.' },
];

export const projectMilestones = [
    { id: 'MS-001', projectId: 'PROJ-001', name: 'Land Acquisition', status: 'Completed', dueDate: '2023-03-31' },
    { id: 'MS-002', projectId: 'PROJ-001', name: 'Phase 1 Construction', status: 'In Progress', dueDate: '2024-08-30' },
    { id: 'MS-003', projectId: 'PROJ-001', name: 'Phase 2 Construction', status: 'Pending', dueDate: '2025-01-15' },
    { id: 'MS-004', projectId: 'PROJ-004', name: 'Foundation Laying', status: 'Completed', dueDate: '2022-05-30' },
    { id: 'MS-005', projectId: 'PROJ-004', name: 'Main Structure', status: 'Completed', dueDate: '2023-02-28' },
    { id: 'MS-006', projectId: 'PROJ-004', name: 'Finishing Works', status: 'Completed', dueDate: '2023-10-31' },
    { id: 'MS-007', projectId: 'PROJ-002', name: 'Pole Installation', status: 'In Progress', dueDate: '2023-12-31' },
    { id: 'MS-008', projectId: 'PROJ-002', name: 'Wiring and Transformers', status: 'Pending', dueDate: '2024-05-31' },
    { id: 'MS-009', projectId: 'PROJ-003', name: 'Demolition and Clearing', status: 'Completed', dueDate: '2023-09-30' },
    { id: 'MS-010', projectId: 'PROJ-003', name: 'New Foundation', status: 'In Progress', dueDate: '2024-04-30' },
    { id: 'MS-011', projectId: 'PROJ-005', name: 'Reservoir Construction', status: 'Completed', dueDate: '2023-08-31' },
    { id: 'MS-012', projectId: 'PROJ-005', name: 'Pipeline Network', status: 'In Progress', dueDate: '2024-06-30' },
    { id: 'MS-013', projectId: 'PROJ-006', name: 'Kiosk Hardware Setup', status: 'Completed', dueDate: '2023-10-31' },
    { id: 'MS-014', projectId: 'PROJ-006', name: 'Software Integration', status: 'In Progress', dueDate: '2024-05-15' },
    { id: 'MS-015', projectId: 'PROJ-007', name: 'Clinic Upgrades', status: 'In Progress', dueDate: '2023-11-30' },
    { id: 'MS-016', projectId: 'PROJ-007', name: 'Staff Training', status: 'Pending', dueDate: '2024-09-30' },
];

export const tenders = [
    { id: 'TND-001', projectId: 'PROJ-008', name: 'Community Hall in Ward 5', status: 'Open', submissionDeadline: '2024-08-15', bids: 3, description: 'Construction of a 2000 sq. ft. community hall with modern amenities in Ward 5, Delhi. The project includes structural work, electricals, plumbing, and finishing.' },
    { id: 'TND-002', projectId: 'PROJ-009', name: 'Skill Development Center', status: 'Open', submissionDeadline: '2024-08-20', bids: 1, description: 'Establishment of a skill development center in a rural area of Haryana. This includes building infrastructure and providing necessary equipment for vocational training.' },
    { id: 'TND-003', projectId: 'PROJ-010', name: 'Sanitation Block Construction', status: 'Closed', submissionDeadline: '2024-07-20', bids: 5, description: 'Construction of 50 public sanitation blocks across designated urban slums in Mumbai to improve hygiene and public health.' },
];

export const bids = [
    { id: 'BID-001', tenderId: 'TND-001', agencyId: 'AGN-001', agencyName: 'InfraBuilders Ltd.', proposedCost: '₹50 Lakh', proposedTimeline: '6 Months', status: 'Submitted', bidDate: '2024-07-25' },
    { id: 'BID-002', tenderId: 'TND-001', agencyId: 'AGN-003', agencyName: 'City Planners Inc.', proposedCost: '₹55 Lakh', proposedTimeline: '5 Months', status: 'Submitted', bidDate: '2024-07-26' },
    { id: 'BID-003', tenderId: 'TND-001', agencyId: 'AGN-004', agencyName: 'Hydro Solutions', proposedCost: '₹48 Lakh', proposedTimeline: '6.5 Months', status: 'Submitted', bidDate: '2024-07-28' },
    { id: 'BID-004', tenderId: 'TND-002', agencyId: 'AGN-005', agencyName: 'Tech Forward', proposedCost: '₹1.2 Cr', proposedTimeline: '12 Months', status: 'Submitted', bidDate: '2024-07-30' },
    { id: 'BID-005', tenderId: 'TND-003', agencyId: 'AGN-001', agencyName: 'InfraBuilders Ltd.', proposedCost: '₹2 Cr', proposedTimeline: '9 Months', status: 'Awarded', bidDate: '2024-07-10' },
    { id: 'BID-006', tenderId: 'TND-003', agencyId: 'AGN-002', agencyName: 'PowerGrid Corp', proposedCost: '₹2.1 Cr', proposedTimeline: '10 Months', status: 'Submitted', bidDate: '2024-07-11' },
    { id: 'BID-007', tenderId: 'TND-003', agencyId: 'AGN-003', agencyName: 'City Planners Inc.', proposedCost: '₹2.2 Cr', proposedTimeline: '9 Months', status: 'Submitted', bidDate: '2024-07-12' },
    { id: 'BID-008', tenderId: 'TND-003', agencyId: 'AGN-004', agencyName: 'Hydro Solutions', proposedCost: '₹1.95 Cr', proposedTimeline: '8 Months', status: 'Submitted', bidDate: '2024-07-12' },
    { id: 'BID-009', tenderId: 'TND-003', agencyId: 'AGN-005', agencyName: 'Tech Forward', proposedCost: '₹2.05 Cr', proposedTimeline: '9.5 Months', status: 'Submitted', bidDate: '2024-07-13' },
];