const express = require("express");
const cors = require("cors");
const path = require("path");

const uploadsPath = require("./config/uploads");

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://smrchicken.com",
        "https://www.smrchicken.com"
    ],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const MAINTENANCE_MODE =
    process.env.MAINTENANCE_MODE === "true";

app.use((req, res, next) => {
    // Allow admin panel
    if (
        req.path === "/adminportal" ||
        req.path.startsWith("/adminportal/")
    ) {
        return next();
    }

    // Allow admin API routes
    if (req.path.startsWith("/api/admin")) {
        return next();
    }

    if (MAINTENANCE_MODE) {
        return res.status(503).send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>SMR Chicken | Under Maintenance</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 24px;
            font-family: Arial, sans-serif;
            color: #234438;
            background: linear-gradient(135deg, #effaf1, #f7faf7);
            overflow-x: hidden;
        }

        .maintenance-card {
            width: 100%;
            max-width: 760px;
            padding: 48px 28px;
            text-align: center;
            background: rgba(255, 255, 255, 0.96);
            border: 1px solid #e1eee4;
            border-radius: 24px;
            box-shadow: 0 20px 60px rgba(27, 93, 54, 0.10);
            animation: appear 0.8s ease both;
        }

        .brand {
            margin-bottom: 12px;
            color: #167342;
            font-size: 15px;
            font-weight: 800;
            letter-spacing: 4px;
        }

        .illustration {
            position: relative;
            width: 220px;
            height: 180px;
            margin: 0 auto 24px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .computer {
            width: 150px;
            height: 112px;
            position: relative;
            border: 7px solid #284b61;
            border-radius: 13px;
            background: #f3fbff;
            box-shadow: 0 10px 0 #d7e6ed;
            animation: float 3s ease-in-out infinite;
        }

        .computer::before {
            content: "";
            position: absolute;
            left: -20px;
            bottom: -20px;
            width: 176px;
            height: 12px;
            border-radius: 0 0 10px 10px;
            background: #8faab5;
        }

        .screen-content {
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 12px;
        }

        .gear {
            font-size: 44px;
            color: #18824c;
            line-height: 1;
            animation: spin 8s linear infinite;
        }

        .progress {
            width: 76px;
            height: 6px;
            border-radius: 20px;
            overflow: hidden;
            background: #d9e8df;
        }

        .progress::after {
            content: "";
            display: block;
            height: 100%;
            width: 45%;
            border-radius: inherit;
            background: #2d9a60;
            animation: loading 2s ease-in-out infinite;
        }

        .icon {
            position: absolute;
            display: grid;
            place-items: center;
            width: 48px;
            height: 48px;
            border-radius: 15px;
            color: #167342;
            background: #e4f5e9;
            border: 1px solid #cce8d4;
            font-size: 25px;
            box-shadow: 0 8px 20px rgba(22, 115, 66, 0.10);
            animation: float 3s ease-in-out infinite;
        }

        .icon-one {
            top: 12px;
            left: 5px;
        }

        .icon-two {
            top: 20px;
            right: 4px;
            animation-delay: 0.5s;
        }

        .icon-three {
            bottom: 5px;
            left: 24px;
            animation-delay: 1s;
        }

        .icon-four {
            bottom: 0;
            right: 20px;
            animation-delay: 1.5s;
        }

        h1 {
            margin: 12px 0 16px;
            color: #176b3a;
            font-size: clamp(30px, 5vw, 46px);
            line-height: 1.15;
        }

        .description {
            max-width: 500px;
            margin: 0 auto;
            color: #63756b;
            font-size: 17px;
            line-height: 1.8;
        }

        .thanks {
            margin-top: 24px;
            color: #26744b;
            font-size: 15px;
        }

        .dots {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-top: 22px;
        }

        .dots span {
            width: 9px;
            height: 9px;
            border-radius: 50%;
            background: #29975a;
            animation: pulse 1.2s infinite ease-in-out;
        }

        .dots span:nth-child(2) {
            animation-delay: 0.2s;
        }

        .dots span:nth-child(3) {
            animation-delay: 0.4s;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(230%); }
        }

        @keyframes pulse {
            0%, 80%, 100% {
                opacity: 0.35;
                transform: scale(0.8);
            }
            40% {
                opacity: 1;
                transform: scale(1.15);
            }
        }

        @keyframes appear {
            from {
                opacity: 0;
                transform: translateY(18px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media (max-width: 480px) {
            .maintenance-card {
                padding: 35px 20px;
            }

            .illustration {
                transform: scale(0.9);
                margin-bottom: 15px;
            }

            .description {
                font-size: 15px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                animation: none !important;
                scroll-behavior: auto !important;
            }
        }
    </style>
</head>

<body>
    <main class="maintenance-card">
        <div class="illustration" aria-hidden="true">
            <div class="icon icon-one">⚙</div>
            <div class="icon icon-two">💻</div>
            <div class="icon icon-three">🔧</div>
            <div class="icon icon-four">🛠</div>

            <div class="computer">
                <div class="screen-content">
                    <div class="gear">⚙</div>
                    <div class="progress"></div>
                </div>
            </div>
        </div>

        <div class="brand">SMR CHICKEN</div>

        <h1>We'll Be Back Soon!</h1>

        <p class="description">
            Our website is currently under maintenance.
            We're working behind the scenes to improve your experience.
        </p>

        <p class="thanks">Thank you for your patience!</p>

        <div class="dots" aria-label="Maintenance in progress">
            <span></span>
            <span></span>
            <span></span>
        </div>
    </main>
</body>
</html>
        `);
    }

    next();
});

// ===========================
// Static Uploads
// ===========================

console.log("Serving uploads from:", uploadsPath);

app.use(
    "/uploads",
    express.static(uploadsPath)
);

// ===========================
// API Routes
// ===========================

const adminRoutes = require("./routes/admin");
const categoryRoutes = require("./routes/category");
const productRoutes = require("./routes/product");
const orderRoutes = require("./routes/orders");

app.use("/api/admin", adminRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// ===========================
// React Build Paths
// ===========================

const clientBuildPath =
    path.join(__dirname, "../public/client/dist");

const adminBuildPath =
    path.join(__dirname, "../public/admin/dist");

// ===========================
// Client
// ===========================

app.use(
    express.static(clientBuildPath)
);

// ===========================
// Admin
// ===========================

app.use(
    "/adminportal",
    express.static(adminBuildPath)
);

// ===========================
// Admin React
// ===========================

app.get("/adminportal/*", (req, res) => {

    res.sendFile(
        path.join(adminBuildPath, "index.html")
    );

});

// ===========================
// Client React
// ===========================

app.get("*", (req, res) => {

    res.sendFile(
        path.join(clientBuildPath, "index.html")
    );

});

module.exports = app;