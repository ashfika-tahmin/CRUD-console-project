import { createInterface } from "node:readline/promises"
import { stdin as input, stdout as output } from "node:process"
import { closeDB, initDB } from "./db.js"
import {
    adminDeleteBlog,
    allBlog,
    allUsers,
    allUsersBlog,
    createBlog,
    deleteBlog,
    searchBlog,
    updateBlog,
    updateUserStatus,
    userBlogs,
    userDelete,
    userLogin,
    userRegistration
} from "./userController.js"

let terminal
let inputLines

class InputClosedError extends Error {}

const ask = async prompt => {
    output.write(prompt)
    const { value, done } = await inputLines.next()
    if (done) {
        throw new InputClosedError()
    }
    return value.trim()
}

async function userMenu(user) {
    while (true) {
        console.log(`
User Menu
1. View Your Blogs
2. Search Blog by ID/Title
3. Create Blog
4. Update Blog
5. Delete Blog
6. Log Out`)
        const choice = await ask("Select an option: ")

        if (choice === "1") {
            await userBlogs(user.id)
        } else if (choice === "2") {
            const searchTerm = await ask("Enter blog ID or title: ")
            await searchBlog(searchTerm, user.id)
        } else if (choice === "3") {
            const title = await ask("Blog title: ")
            const content = await ask("Blog content: ")
            const category = await ask("Category: ")
            await createBlog(user.id, title, content, category)
        } else if (choice === "4") {
            const blogId = await ask("Enter blog ID to update: ")
            const updates = {}
            const title = await ask("New title (leave blank to keep current): ")
            const content = await ask("New content (leave blank to keep current): ")
            const category = await ask("New category (leave blank to keep current): ")
            if (title.trim()) updates.blogTitle = title
            if (content.trim()) updates.blog = content
            if (category.trim()) updates.category = category
            if (Object.keys(updates).length === 0) {
                console.log("No changes provided")
            } else {
                await updateBlog(blogId, user.id, updates)
            }
        } else if (choice === "5") {
            const blogId = await ask("Enter blog ID to delete: ")
            await deleteBlog(blogId, user.id)
        } else if (choice === "6") {
            return
        } else {
            console.log("Invalid option")
        }
    }
}

async function adminMenu() {
    while (true) {
        console.log(`
Admin Menu
1. View All Users
2. View All Blogs
3. Search Blog by ID/Title
4. Update User
5. Delete User
6. Delete Blog
7. Log Out`)
        const choice = await ask("Select an option: ")

        if (choice === "1") {
            await allUsers()
        } else if (choice === "2") {
            await allUsersBlog()
        } else if (choice === "3") {
            const searchTerm = await ask("Enter blog ID or title: ")
            await searchBlog(searchTerm)
        } else if (choice === "4") {
            const userId = await ask("Enter user ID: ")
            const status = (await ask("Set active status (true/false): ")).toLowerCase()
            if (status === "true" || status === "false") {
                await updateUserStatus(userId, status === "true")
            } else {
                console.log("Enter true or false")
            }
        } else if (choice === "5") {
            const userId = await ask("Enter user ID to delete: ")
            await userDelete(userId)
        } else if (choice === "6") {
            const blogId = await ask("Enter blog ID to delete: ")
            await adminDeleteBlog(blogId)
        } else if (choice === "7") {
            return
        } else {
            console.log("Invalid option")
        }
    }
}

async function mainMenu() {
    while (true) {
        console.log(`
CRUD Console Project
1. View All Blogs
2. Login
3. Register
4. Exit`)
        const choice = await ask("Select an option: ")

        if (choice === "1") {
            await allBlog()
        } else if (choice === "2") {
            const email = await ask("Email: ")
            const password = await ask("Password: ")
            const user = await userLogin(email, password)
            if (user) {
                if (user.role === "admin") {
                    await adminMenu()
                } else {
                    await userBlogs(user.id)
                    await userMenu(user)
                }
            }
        } else if (choice === "3") {
            const firstname = await ask("First name: ")
            const lastname = await ask("Last name: ")
            const email = await ask("Email: ")
            const password = await ask("Password: ")
            await userRegistration(firstname, lastname, email, password)
        } else if (choice === "4") {
            return
        } else {
            console.log("Invalid option")
        }
    }
}

try {
    await initDB()
    terminal = createInterface({ input, output })
    inputLines = terminal[Symbol.asyncIterator]()
    await mainMenu()
} catch (error) {
    if (!(error instanceof InputClosedError)) {
        throw error
    }
} finally {
    terminal?.close()
    await closeDB()
}
