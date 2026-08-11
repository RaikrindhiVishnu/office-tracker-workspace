# Firebase Schema Documentation

This document describes the structure of the Firestore database used in the Office Tracker Workspace.

## Collections

### 1. `users`
Stores user profile information, authentication mapping, and workspace details.
- `email` (string): The user's email address.
- `name` (string): The user's full name.
- `role` (string): "employee", "manager", "admin", "superadmin"
- `department` (string): e.g., "Engineering", "HR"
- `companyId` (string): The ID of the company workspace the user belongs to.
- `accountType` (string): High-level categorization (e.g., "EMPLOYEE", "ADMIN")
- `createdAt` (timestamp): Registration date.
- `status` (string): "active", "inactive"
- `phone` (string, optional)
- `timezone` (string, optional)

### 2. `companies`
Stores workspace information and subscription details.
- `companyName` (string)
- `ownerId` (string): The `uid` of the user who created it.
- `createdAt` (timestamp)
- `plan` (object): Subscription information (id, name, billing, status, seats)
- `workspace` (object): Configuration (maintenanceMode, allowLogin)

### 3. `invitations`
Stores pending invitations for new employees to join the platform.
- `email` (string)
- `role` (string)
- `department` (string)
- `companyId` (string)
- `token` (string): The unique token used in the invite link.
- `status` (string): "pending", "accepted", "expired"
- `expiresAt` (timestamp)
- `createdAt` (timestamp)

### 4. `appraisals`
Stores quarterly or annual performance reviews submitted by employees and reviewed by managers.
- `uid` (string): ID of the employee
- `userName` (string)
- `userEmail` (string)
- `period` (string): e.g., "2026 Q1"
- `achievements` (string)
- `challenges` (string)
- `goals` (string)
- `selfRating` (number)
- `status` (string): "Pending Review", "Approved", "Needs Revision"
- `managerFeedback` (string, optional)
- `managerRating` (number, optional)
- `createdAt` (timestamp)

### 5. `projectTasks`
Stores Kanban board tasks and assignments.
- `title` (string)
- `description` (string)
- `assignedTo` (string): User ID
- `projectId` (string)
- `status` (string): "New", "In Progress", "Ready For QA", "Done"
- `createdAt` (timestamp)

### 6. `employeeDocs`
Stores secure documents like ID cards, tax forms, and generic compliance files.
- `employeeId` (string)
- `name` (string): File name
- `type` (string): MIME type
- `url` (string): Firebase Storage download URL or local object URL
- `category` (string): "general", "tax", "idcard"
- `createdAt` (timestamp)
- `versions` (array): Previous versions of the document

---
*Note: Ensure you update this schema documentation whenever a new collection is added or modified.*
