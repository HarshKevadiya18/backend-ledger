const epxress = require("express");
const cookieParser = require("cookie-parser");

const app = epxress();

app.use(epxress.json());
app.use(cookieParser());

/**
 * - Routes required
 */
const authRouter = require("./routes/auth.routes");
const accountRouter = require("./routes/account.routes");
const transactionRoutes = require("./routes/transaction.routes");

// Dummy API
app.get("/", (req, res) => {
  res.send("Ledger Service is up and running");
});

/**
 * - Use Routes
 */
app.get("/", (req, res) => {
  res.send("Ledger Service is up and running");
});

app.use("/api/auth", authRouter);
app.use("/api/accounts", accountRouter);
app.use("/api/transactions", transactionRoutes);

module.exports = app;
