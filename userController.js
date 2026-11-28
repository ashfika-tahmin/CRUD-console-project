import { Op } from "sequelize"
import { Blog, User } from "./db.js"

export async function userRegistration(firstname, lastname, email, password) {
    const existing = await User.findOne({ where: { email } })
    if (existing) {
        console.log("User is already registered")
        return null
    }

    const user = await User.create({ firstname, lastname, email, password })
    console.log("User is created")
    return user
}

export async function userLogin(email, password) {
    const user = await User.findOne({ where: { email } })
    if (!user || user.password !== password) {
        console.log("Invalid email or password")
        return null
    }

    if (!user.isActive) {
        console.log("User is deactivated")
        return null
    }

    return user
}

export async function userBlogs(userId) {
    const blogs = await Blog.findAll({
        where: { userId },
        attributes: ["id", "blogTitle"]
    })

    if (blogs.length === 0) {
        console.log("No blogs are found")
        return blogs
    }

    console.log(JSON.stringify(blogs, null, 2))
    return blogs
}

export async function allBlog() {
    const blogs = await Blog.findAll({
        include: [{
            model: User,
            attributes: ["id", "firstname", "lastname"]
        }]
    })

    if (blogs.length === 0) {
        console.log("No blogs are found")
        return blogs
    }

    console.log(JSON.stringify(blogs, null, 2))
    return blogs
}

export async function allUsers() {
    const users = await User.findAll({
        attributes: { exclude: ["password"] }
    })
    console.log(JSON.stringify(users, null, 2))
    return users
}

export async function allUsersBlog() {
    return allBlog()
}

export async function searchBlog(searchTerm, userId) {
    const conditions = []
    const id = Number(searchTerm)
    if (searchTerm.trim() !== "" && Number.isInteger(id) && id > 0) {
        conditions.push({ id })
    }
    conditions.push({ blogTitle: { [Op.like]: `%${searchTerm}%` } })

    const where = {
        [Op.or]: conditions
    }
    if (userId !== undefined) {
        where.userId = userId
    }

    const blogs = await Blog.findAll({
        where,
        include: [{
            model: User,
            attributes: ["id", "firstname", "lastname"]
        }]
    })

    if (blogs.length === 0) {
        console.log("No matching blogs found")
        return blogs
    }

    console.log(JSON.stringify(blogs, null, 2))
    return blogs
}

export async function createBlog(userId, blogTitle, blog, category) {
    const newBlog = await Blog.create({ userId, blogTitle, blog, category })
    console.log("Blog is created")
    return newBlog
}

export async function updateBlog(blogId, userId, updates) {
    const [updatedCount] = await Blog.update(updates, {
        where: { id: blogId, userId }
    })

    console.log(updatedCount ? "Blog is updated" : "No blog found")
    return updatedCount > 0
}

export async function deleteBlog(blogId, userId) {
    const deletedCount = await Blog.destroy({
        where: { id: blogId, userId }
    })

    console.log(deletedCount ? "Blog is deleted" : "No blog found")
    return deletedCount > 0
}

export async function updateUserStatus(userId, isActive) {
    const [updatedCount] = await User.update({ isActive }, {
        where: { id: userId }
    })

    console.log(updatedCount ? "User status is updated" : "No user found")
    return updatedCount > 0
}

export async function userDelete(userId) {
    const deletedCount = await User.destroy({ where: { id: userId } })
    console.log(deletedCount ? "User is deleted" : "No user found")
    return deletedCount > 0
}

export async function adminDeleteBlog(blogId) {
    const deletedCount = await Blog.destroy({ where: { id: blogId } })
    console.log(deletedCount ? "Blog is deleted" : "No blog found")
    return deletedCount > 0
}
