# CRUD Console Project

CRUD Console Project is a Node.js command-line application for creating and managing blog posts. It provides a simple menu-driven interface for visitors, registered users, and administrators.

Visitors can browse available blogs, while registered users can create, search, update, and delete their own posts after logging in. Administrators can manage users and blogs, including activating or deactivating accounts and removing content.

The project uses MySQL for persistent data storage and Sequelize for database connection, models, relationships, and table synchronization.

## Requirements

- Node.js and npm
- MySQL server

## Setup

1. Install the project dependencies:

   ```bash
   npm install
   ```

2. Create the MySQL database:

   ```sql
   CREATE DATABASE blogdb;
   ```

   The database name can be changed to match your configuration.

3. Create a `.env` file in the project directory using `.env.example` as a template:

   ```dotenv
   DB_NAME=blogdb
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_HOST=localhost
   DB_PORT=3306
   ```

   Set these values to match your MySQL server. Keep your actual `.env` credentials private.

4. Start the application from the project directory:

   ```bash
   node main.js
   ```

On startup, the application authenticates with MySQL and Sequelize creates the `users` and `blogs` tables if they do not already exist. Existing tables are not altered automatically, so they should match the models described below.

## Database

The application uses two tables:

- **`users`**: `id`, `firstname`, `lastname`, `email`, `password`, `isActive`, `role`, `createAt`, and `updateAt`. Email addresses must be unique. New users are active by default and have the `user` role by default.
- **`blogs`**: `id`, `userId`, `blogTitle`, `blog`, `category`, `createAt`, and `updateAt`. Each blog belongs to a user through `userId`; deleting a user cascades to their blogs.

To grant admin access, first register the user through the application, then update their role in MySQL. For example:

```sql
UPDATE users
SET role = 'admin'
WHERE email = 'admin@example.com';
```

The email must match the registered account. The application opens the admin menu for users whose role is exactly `admin`.

## Features and usage

At the main menu:

- **View All Blogs**: View publicly available blogs.
- **Login**: Sign in with a registered account.
- **Register**: Create a user account. New accounts receive the `user` role.
- **Exit**: Close the application.

After login, a regular user can:

- View their own blogs.
- Search their blogs by ID or title.
- Create, update, and delete their own blogs.
- Log out.

An admin can:

- View all users (passwords are excluded from this listing).
- View all blogs and search all blogs by ID or title.
- Activate or deactivate a user.
- Delete a user or any blog.
- Log out.

##Attachment video link :

https://drive.google.com/file/d/1m72P-cohyAn8BUVXnf_DyZVzP9_mxLnI/view?usp=sharing
