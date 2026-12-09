import request from "supertest";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { MongoMemoryServer } from "mongodb-memory-server";

import {
    describe,
    test,
    expect,
    beforeAll,
    beforeEach,
    afterEach,
    afterAll
} from "@jest/globals";

let app;
let mongoServer;
let agent;

const testUser = {
    name: "Prem Test",
    email: "premtest@example.com",
    password: "Prem@12345"
};

const testProduct = {
    name: "Engineering Mathematics Book",
    description: "Second hand engineering book",
    price: 350,
    category: "Books"
};


// DATABASE CONNECTION

beforeAll(async () => {

    process.env.NODE_ENV = "test";
    process.env.JWT_SECRET = "marketplace-test-secret";
    process.env.GEMINI_API_KEY = "test-placeholder-key";

    mongoServer = await MongoMemoryServer.create();

    await mongoose.connect(mongoServer.getUri());

    app = (await import("../app.js")).default;

    console.log("Test MongoDB Connected");

});


afterEach(async () => {

    if (mongoose.connection.readyState === 1) {

        const collections = mongoose.connection.collections;

        for (const name in collections) {
            await collections[name].deleteMany({});
        }

    }

});


afterAll(async () => {

    await mongoose.disconnect();

    if (mongoServer) {
        await mongoServer.stop();
    }

    console.log("Test MongoDB Disconnected");

});


// AUTHENTICATION TESTING

describe("Authentication Testing", () => {


    // 1. REGISTER USER

    test("POST - Register User", async () => {

        const res = await request(app)
            .post("/api/users/register")
            .send(testUser);

        console.log("Register Status:", res.status);
        console.log("Register Message:", res.body.message);

        expect(res.status).toBe(201);

        // Verify user in MongoDB

        const user = await mongoose.connection
            .collection("users")
            .findOne({ email: testUser.email });

        expect(user).not.toBeNull();

        expect(user.name).toBe(testUser.name);

        expect(user.role).toBe("member");

        expect(typeof user.password).toBe("string");

        expect(user.password).not.toBe(testUser.password);

        expect(await bcrypt.compare(
            testUser.password,
            user.password
        )).toBe(true);

        console.log("User Registered Successfully");

    });


    // 2. LOGIN USER

    test("POST - Login User", async () => {

        agent = request.agent(app);

        await agent
            .post("/api/users/register")
            .send(testUser)
            .expect(201);

        const res = await agent
            .post("/api/users/login")
            .send({
                email: testUser.email,
                password: testUser.password
            });

        console.log("Login Status:", res.status);
        console.log("Login Message:", res.body.message);

        expect(res.status).toBe(200);

        expect(res.headers["set-cookie"]).toBeDefined();

        const token = res.headers["set-cookie"]
            .find(cookie => cookie.startsWith("token="));

        expect(token).toBeDefined();
        expect(token).toMatch(/HttpOnly/i);

        // Verify authenticated profile

        const profile = await agent
            .get("/api/users/profile");

        expect(profile.status).toBe(200);

        expect(profile.body.email).toBe(testUser.email);

        console.log("Login Successful");
        console.log("JWT Authentication Successful");

    });

});


// CRUD TESTING

describe("CRUD Testing", () => {

    let productId;


    // Login before each CRUD test

    beforeEach(async () => {

        agent = request.agent(app);

        await agent
            .post("/api/users/register")
            .send(testUser)
            .expect(201);

        // Set admin role in test database

        await mongoose.connection
            .collection("users")
            .updateOne(
                { email: testUser.email },
                { $set: { role: "admin" } }
            );

        await agent
            .post("/api/users/login")
            .send({
                email: testUser.email,
                password: testUser.password
            })
            .expect(200);

    });


    // Create sample product

    const createProduct = async () => {

        await agent
            .post("/api/products")
            .send(testProduct)
            .expect(201);

        const product = await mongoose.connection
            .collection("products")
            .findOne({ name: testProduct.name });

        expect(product).not.toBeNull();

        productId = product._id.toString();

    };


    // 1. POST - CREATE PRODUCT

    test("POST - Add Product", async () => {

        const res = await agent
            .post("/api/products")
            .send(testProduct);

        console.log("POST Status:", res.status);
        console.log("POST Message:", res.body.message);

        expect(res.status).toBe(201);

        // Verify created product in MongoDB

        const product = await mongoose.connection
            .collection("products")
            .findOne({ name: testProduct.name });

        expect(product).not.toBeNull();

        expect(product.price).toBe(350);

        console.log("Product Created Successfully");
        console.log("Product ID:", product._id.toString());

    });


    // 2. GET - READ ALL PRODUCTS

    test("GET - All Products", async () => {

        await createProduct();

        const res = await agent
            .get("/api/products");

        console.log("GET Status:", res.status);

        expect(res.status).toBe(200);

        const products = Array.isArray(res.body)
            ? res.body
            : res.body.products;

        expect(Array.isArray(products)).toBe(true);

        expect(products.length).toBeGreaterThan(0);

        console.log("All Products Retrieved Successfully");

    });


    // 3. GET - READ PRODUCT BY ID

    test("GET - Product By ID", async () => {

        await createProduct();

        const res = await agent
            .get(`/api/products/${productId}`);

        console.log("GET By ID Status:", res.status);

        expect(res.status).toBe(200);

        const product = res.body.product || res.body;

        expect(product._id).toBe(productId);

        expect(product.name).toBe(testProduct.name);

        console.log("Product Retrieved Successfully");

    });


    // 4. PUT - UPDATE PRODUCT

    test("PUT - Update Product", async () => {

        await createProduct();

        const res = await agent
            .put(`/api/products/${productId}`)
            .send({
                ...testProduct,
                name: "Updated Mathematics Book",
                price: 250
            });

        console.log("PUT Status:", res.status);
        console.log("PUT Message:", res.body.message);

        expect(res.status).toBe(200);

        // Verify updated product in MongoDB

        const product = await mongoose.connection
            .collection("products")
            .findOne({
                _id: new mongoose.Types.ObjectId(productId)
            });

        expect(product).not.toBeNull();

        expect(product.name).toBe("Updated Mathematics Book");

        expect(product.price).toBe(250);

        console.log("Product Updated Successfully");

    });


    // 5. DELETE - DELETE PRODUCT

    test("DELETE - Delete Product", async () => {

        await createProduct();

        const res = await agent
            .delete(`/api/products/${productId}`);

        console.log("DELETE Status:", res.status);
        console.log("DELETE Message:", res.body.message);

        expect(res.status).toBe(200);

        // Verify deleted product in MongoDB

        const product = await mongoose.connection
            .collection("products")
            .findOne({
                _id: new mongoose.Types.ObjectId(productId)
            });

        expect(product).toBeNull();

        console.log("Product Deleted Successfully");

    });

});