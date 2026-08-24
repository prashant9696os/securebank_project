import { useState } from "react";
import "./App.css";

function App() {
  // =====================================================
  // AUTHENTICATION
  // =====================================================

  const [isRegister, setIsRegister] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // =====================================================
  // LOGIN
  // =====================================================

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // =====================================================
  // REGISTER
  // =====================================================

  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");

  // =====================================================
  // DASHBOARD
  // =====================================================

  const [activePage, setActivePage] = useState("Dashboard");

  const [profile, setProfile] = useState(null);
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loans, setLoans] = useState([]);
  const [beneficiaries, setBeneficiaries] = useState([]);

  // =====================================================
  // FUND TRANSFER
  // =====================================================

  const [receiverAccountNumber, setReceiverAccountNumber] =
    useState("");

  const [transferAmount, setTransferAmount] = useState("");
  const [transferMessage, setTransferMessage] = useState("");

  // =====================================================
  // LOAN
  // =====================================================

  const [loanType, setLoanType] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [loanTenure, setLoanTenure] = useState("");
  const [loanMessage, setLoanMessage] = useState("");

  // =====================================================
  // BENEFICIARY
  // =====================================================

  const [beneficiaryName, setBeneficiaryName] = useState("");
  const [beneficiaryAccountNumber, setBeneficiaryAccountNumber] =
    useState("");
  const [beneficiaryBankName, setBeneficiaryBankName] = useState("");
  const [beneficiaryIfscCode, setBeneficiaryIfscCode] = useState("");
  const [beneficiaryMessage, setBeneficiaryMessage] = useState("");
  const [deleteBeneficiaryMessage, setDeleteBeneficiaryMessage] =
    useState("");

  // =====================================================
  // DEPOSIT
  // =====================================================

  const [depositAmount, setDepositAmount] = useState("");
  const [depositMessage, setDepositMessage] = useState("");

  // =====================================================
  // WITHDRAW
  // =====================================================

  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawMessage, setWithdrawMessage] = useState("");

  // =====================================================
  // CLEAR LOGIN FORM
  // =====================================================

  const clearLoginForm = () => {
    setLoginEmail("");
    setLoginPassword("");
  };

  // =====================================================
  // CLEAR REGISTER FORM
  // =====================================================

  const clearRegisterForm = () => {
    setRegisterName("");
    setRegisterEmail("");
    setRegisterPassword("");
    setRegisterPhone("");
  };

  // =====================================================
  // OPEN REGISTER
  // =====================================================

  const openRegisterPage = () => {
    clearRegisterForm();
    setIsRegister(true);
  };

  // =====================================================
  // OPEN LOGIN
  // =====================================================

  const openLoginPage = () => {
    clearRegisterForm();
    setLoginPassword("");
    setIsRegister(false);
  };

  // =====================================================
  // LOAD ACCOUNT
  // =====================================================

  const loadAccount = async (token) => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/accounts/",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAccount(data);
      } else {
        setAccount(null);
      }
    } catch (error) {
      console.error("Account fetch error:", error);
      setAccount(null);
    }
  };

  // =====================================================
  // LOAD TRANSACTIONS
  // =====================================================

  const loadTransactions = async (token) => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/transactions/",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setTransactions(Array.isArray(data) ? data : []);
      } else {
        console.error("Transaction API error:", data);
        setTransactions([]);
      }
    } catch (error) {
      console.error("Transaction fetch error:", error);
      setTransactions([]);
    }
  };

  // =====================================================
  // LOAD LOANS
  // =====================================================

  const loadLoans = async (token) => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/loans/",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setLoans(Array.isArray(data) ? data : []);
      } else {
        setLoans([]);
      }
    } catch (error) {
      console.error("Loan fetch error:", error);
      setLoans([]);
    }
  };

  // =====================================================
  // LOAD BENEFICIARIES
  // =====================================================

  const loadBeneficiaries = async (token) => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/beneficiaries/",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setBeneficiaries(Array.isArray(data) ? data : []);
      } else {
        setBeneficiaries([]);
      }
    } catch (error) {
      console.error("Beneficiary fetch error:", error);
      setBeneficiaries([]);
    }
  };

  // =====================================================
  // LOGIN
  // =====================================================

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/customers/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: loginEmail,
            password: loginPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.detail || "Invalid email or password");
        return;
      }

      const token = data.access_token;

      if (!token) {
        alert("Login failed. Access token not received.");
        return;
      }

      localStorage.setItem("access_token", token);

      // -------------------------------------------------
      // LOAD PROFILE
      // -------------------------------------------------

      const profileResponse = await fetch(
        "http://127.0.0.1:8000/customers/profile",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const profileData = await profileResponse.json();

      if (!profileResponse.ok) {
        alert(
          profileData.detail || "Unable to load profile"
        );
        return;
      }

      setProfile(profileData);

      // -------------------------------------------------
      // LOAD ALL DATA
      // -------------------------------------------------

      await loadAccount(token);
      await loadTransactions(token);
      await loadLoans(token);
      await loadBeneficiaries(token);

      // -------------------------------------------------
      // LOGIN SUCCESS
      // -------------------------------------------------

      setIsLoggedIn(true);
      setIsRegister(false);
      setActivePage("Dashboard");

      setLoginPassword("");
    } catch (error) {
      console.error("Login error:", error);

      alert("Unable to connect to backend");
    }
  };

  // =====================================================
  // REGISTER
  // =====================================================

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/customers/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: registerName,
            email: registerEmail,
            password: registerPassword,
            phone: registerPhone,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.detail || "Registration failed");
        return;
      }

      const newRegisteredEmail = registerEmail;

      clearRegisterForm();

      setIsRegister(false);

      setLoginEmail(newRegisteredEmail);
      setLoginPassword("");

      alert(
        "Registration Successful! Please login with your email and password."
      );
    } catch (error) {
      console.error("Registration error:", error);

      alert("Unable to connect to backend");
    }
  };

  // =====================================================
  // CREATE ACCOUNT
  // =====================================================

  const handleCreateAccount = async () => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      alert("Please login again.");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/accounts/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            account_type: "Savings",
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAccount(data);

        await loadAccount(token);

        alert("Account created successfully!");
      } else {
        alert(
          data.detail || "Account creation failed."
        );
      }
    } catch (error) {
      console.error("Account creation error:", error);

      alert("Unable to connect to backend.");
    }
  };

  // =====================================================
  // DEPOSIT
  // =====================================================

  const handleDeposit = async (e) => {
    e.preventDefault();

    setDepositMessage("");

    const token = localStorage.getItem("access_token");

    if (!token) {
      setDepositMessage("Please login again.");
      return;
    }

    if (!account) {
      setDepositMessage("Please create an account first.");
      return;
    }

    if (!depositAmount) {
      setDepositMessage("Please enter deposit amount.");
      return;
    }

    if (Number(depositAmount) <= 0) {
      setDepositMessage(
        "Deposit amount must be greater than 0."
      );
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/accounts/deposit?amount=${Number(
          depositAmount
        )}`,
        {
          method: "PUT",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAccount(data);

        setDepositMessage(
          `₹${depositAmount} deposited successfully!`
        );

        setDepositAmount("");

        await loadAccount(token);
        await loadTransactions(token);
      } else {
        setDepositMessage(
          data.detail || "Deposit failed."
        );
      }
    } catch (error) {
      console.error("Deposit error:", error);

      setDepositMessage(
        "Unable to connect to backend."
      );
    }
  };

  // =====================================================
  // WITHDRAW
  // =====================================================

  const handleWithdraw = async (e) => {
    e.preventDefault();

    setWithdrawMessage("");

    const token = localStorage.getItem("access_token");

    if (!token) {
      setWithdrawMessage("Please login again.");
      return;
    }

    if (!account) {
      setWithdrawMessage(
        "Please create an account first."
      );
      return;
    }

    if (!withdrawAmount) {
      setWithdrawMessage(
        "Please enter withdrawal amount."
      );
      return;
    }

    if (Number(withdrawAmount) <= 0) {
      setWithdrawMessage(
        "Withdrawal amount must be greater than 0."
      );
      return;
    }

    if (Number(withdrawAmount) > Number(account.balance)) {
      setWithdrawMessage(
        "Insufficient balance."
      );
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/accounts/withdraw?amount=${Number(
          withdrawAmount
        )}`,
        {
          method: "PUT",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAccount(data);

        setWithdrawMessage(
          `₹${withdrawAmount} withdrawn successfully!`
        );

        setWithdrawAmount("");

        await loadAccount(token);
        await loadTransactions(token);
      } else {
        setWithdrawMessage(
          data.detail || "Withdrawal failed."
        );
      }
    } catch (error) {
      console.error("Withdrawal error:", error);

      setWithdrawMessage(
        "Unable to connect to backend."
      );
    }
  };

  // =====================================================
  // FUND TRANSFER
  // =====================================================

  const handleTransfer = async (e) => {
    e.preventDefault();

    setTransferMessage("");

    const token = localStorage.getItem("access_token");

    if (!token) {
      setTransferMessage("Please login again.");
      return;
    }

    if (!receiverAccountNumber || !transferAmount) {
      setTransferMessage(
        "Please enter receiver account number and amount."
      );
      return;
    }

    if (Number(transferAmount) <= 0) {
      setTransferMessage(
        "Transfer amount must be greater than 0."
      );
      return;
    }

    if (
      account &&
      Number(transferAmount) > Number(account.balance)
    ) {
      setTransferMessage("Insufficient balance.");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/transfers/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            receiver_account_number:
              receiverAccountNumber,
            amount: Number(transferAmount),
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setTransferMessage(
          `Transfer successful! ₹${transferAmount} sent successfully.`
        );

        setReceiverAccountNumber("");
        setTransferAmount("");

        await loadAccount(token);
        await loadTransactions(token);
      } else {
        setTransferMessage(
          data.detail || "Transfer failed."
        );
      }
    } catch (error) {
      console.error("Transfer error:", error);

      setTransferMessage(
        "Unable to connect to backend."
      );
    }
  };

  // =====================================================
  // LOAN REQUEST
  // =====================================================

  const handleLoanRequest = async (e) => {
    e.preventDefault();

    setLoanMessage("");

    const token = localStorage.getItem("access_token");

    if (!token) {
      setLoanMessage("Please login again.");
      return;
    }

    if (!loanType || !loanAmount || !loanTenure) {
      setLoanMessage(
        "Please fill all loan details."
      );
      return;
    }

    if (Number(loanAmount) <= 0) {
      setLoanMessage(
        "Loan amount must be greater than 0."
      );
      return;
    }

    if (Number(loanTenure) <= 0) {
      setLoanMessage(
        "Loan tenure must be greater than 0."
      );
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/loans/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            loan_type: loanType,
            amount: Number(loanAmount),
            tenure: Number(loanTenure),
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setLoanMessage(
          "Loan request submitted successfully!"
        );

        setLoanType("");
        setLoanAmount("");
        setLoanTenure("");

        await loadLoans(token);
      } else {
        setLoanMessage(
          data.detail || "Loan request failed."
        );
      }
    } catch (error) {
      console.error("Loan request error:", error);

      setLoanMessage(
        "Unable to connect to backend."
      );
    }
  };

  // =====================================================
  // CREATE BENEFICIARY
  // =====================================================

  const handleCreateBeneficiary = async (e) => {
    e.preventDefault();

    setBeneficiaryMessage("");
    setDeleteBeneficiaryMessage("");

    const token = localStorage.getItem("access_token");

    if (!token) {
      setBeneficiaryMessage("Please login again.");
      return;
    }

    if (
      !beneficiaryName ||
      !beneficiaryAccountNumber ||
      !beneficiaryBankName ||
      !beneficiaryIfscCode
    ) {
      setBeneficiaryMessage(
        "Please fill all beneficiary details."
      );
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/beneficiaries/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            beneficiary_name: beneficiaryName,
            account_number: beneficiaryAccountNumber,
            bank_name: beneficiaryBankName,
            ifsc_code: beneficiaryIfscCode,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setBeneficiaryMessage(
          "Beneficiary added successfully!"
        );

        setBeneficiaryName("");
        setBeneficiaryAccountNumber("");
        setBeneficiaryBankName("");
        setBeneficiaryIfscCode("");

        await loadBeneficiaries(token);
      } else {
        setBeneficiaryMessage(
          data.detail ||
            "Failed to add beneficiary."
        );
      }
    } catch (error) {
      console.error(
        "Beneficiary creation error:",
        error
      );

      setBeneficiaryMessage(
        "Unable to connect to backend."
      );
    }
  };

  // =====================================================
  // DELETE BENEFICIARY
  // =====================================================

  const handleDeleteBeneficiary = async (
    beneficiaryId
  ) => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      setDeleteBeneficiaryMessage(
        "Please login again."
      );
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this beneficiary?"
    );

    if (!confirmDelete) {
      return;
    }

    setDeleteBeneficiaryMessage("");

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/beneficiaries/${beneficiaryId}`,
        {
          method: "DELETE",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setDeleteBeneficiaryMessage(
          data.message ||
            "Beneficiary deleted successfully!"
        );

        await loadBeneficiaries(token);
      } else {
        setDeleteBeneficiaryMessage(
          data.detail ||
            "Failed to delete beneficiary."
        );
      }
    } catch (error) {
      console.error(
        "Delete beneficiary error:",
        error
      );

      setDeleteBeneficiaryMessage(
        "Unable to connect to backend."
      );
    }
  };

  // =====================================================
  // NAVIGATION
  // =====================================================

  const handleNavigation = async (page) => {
    setActivePage(page);

    const token = localStorage.getItem("access_token");

    if (!token) {
      return;
    }

    if (page === "Dashboard") {
      await loadAccount(token);
      await loadTransactions(token);
      await loadLoans(token);
      await loadBeneficiaries(token);
    }

    if (page === "Transactions") {
      await loadTransactions(token);
    }

    if (page === "Account") {
      await loadAccount(token);
    }

    if (page === "Loans") {
      await loadLoans(token);
    }

    if (page === "Beneficiaries") {
      setBeneficiaryMessage("");
      setDeleteBeneficiaryMessage("");
      await loadBeneficiaries(token);
    }
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem("access_token");

    setIsLoggedIn(false);
    setIsRegister(false);

    setProfile(null);
    setAccount(null);
    setTransactions([]);
    setLoans([]);
    setBeneficiaries([]);

    setActivePage("Dashboard");

    clearLoginForm();
    clearRegisterForm();

    setReceiverAccountNumber("");
    setTransferAmount("");
    setTransferMessage("");

    setLoanType("");
    setLoanAmount("");
    setLoanTenure("");
    setLoanMessage("");

    setBeneficiaryName("");
    setBeneficiaryAccountNumber("");
    setBeneficiaryBankName("");
    setBeneficiaryIfscCode("");
    setBeneficiaryMessage("");
    setDeleteBeneficiaryMessage("");

    setDepositAmount("");
    setDepositMessage("");

    setWithdrawAmount("");
    setWithdrawMessage("");
  };

  // =====================================================
  // LOGIN / REGISTER SCREEN
  // =====================================================

  if (!isLoggedIn || !profile) {
    return (
      <div className="login-container">
        <div className="login-card">

          <h1>SecureBank</h1>

          <p className="subtitle">
            Digital Banking Management System
          </p>

          {!isRegister ? (
            <>
              <h2>Login</h2>

              <form onSubmit={handleLogin}>

                <div className="form-group">
                  <label>Email</label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={loginEmail}
                    onChange={(e) =>
                      setLoginEmail(e.target.value)
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>

                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) =>
                      setLoginPassword(e.target.value)
                    }
                    required
                  />
                </div>

                <button type="submit">
                  Login
                </button>

              </form>

              <p className="register-text">
                Don't have an account?{" "}

                <span onClick={openRegisterPage}>
                  Register
                </span>
              </p>
            </>
          ) : (
            <>
              <h2>Register</h2>

              <form onSubmit={handleRegister}>

                <div className="form-group">
                  <label>Name</label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={registerName}
                    onChange={(e) =>
                      setRegisterName(e.target.value)
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={registerEmail}
                    onChange={(e) =>
                      setRegisterEmail(e.target.value)
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>

                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={registerPassword}
                    onChange={(e) =>
                      setRegisterPassword(e.target.value)
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone</label>

                  <input
                    type="text"
                    placeholder="Enter your phone number"
                    value={registerPhone}
                    onChange={(e) =>
                      setRegisterPhone(e.target.value)
                    }
                    required
                  />
                </div>

                <button type="submit">
                  Register
                </button>

              </form>

              <p className="register-text">
                Already have an account?{" "}

                <span onClick={openLoginPage}>
                  Login
                </span>
              </p>
            </>
          )}

        </div>
      </div>
    );
  }

  // =====================================================
  // DASHBOARD
  // =====================================================

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>SecureBank</h1>

        <p className="subtitle">
          Digital Banking Management System
        </p>

        {/* =====================================================
            NAVIGATION
        ===================================================== */}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginBottom: "25px",
          }}
        >

          {[
            "Dashboard",
            "Account",
            "Beneficiaries",
            "Fund Transfer",
            "Transactions",
            "Loans",
          ].map((page) => (
            <button
              key={page}
              onClick={() =>
                handleNavigation(page)
              }
              style={{
                width: "auto",
                flex: "1 1 auto",
                background:
                  activePage === page
                    ? "#174dcc"
                    : "#1f5eff",
                marginTop: 0,
              }}
            >
              {page}
            </button>
          ))}

        </div>

        {/* =====================================================
            WELCOME
        ===================================================== */}

        <h2>
          Welcome, {profile.name}
        </h2>

        {/* =====================================================
            DASHBOARD
        ===================================================== */}

        {activePage === "Dashboard" && (
          <>

            <div className="profile-section">

              <h3>
                Customer Profile
              </h3>

              <p>
                <strong>Customer ID:</strong>{" "}
                {profile.id}
              </p>

              <p>
                <strong>Name:</strong>{" "}
                {profile.name}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {profile.email}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {profile.phone}
              </p>

            </div>

            <div className="profile-section">

              <h3>
                Account Summary
              </h3>

              {account ? (
                <>

                  <p>
                    <strong>
                      Account Number:
                    </strong>{" "}
                    {account.account_number}
                  </p>

                  <p>
                    <strong>
                      Account Type:
                    </strong>{" "}
                    {account.account_type}
                  </p>

                  <p>
                    <strong>
                      Balance:
                    </strong>{" "}
                    ₹{account.balance}
                  </p>

                  <p>
                    <strong>
                      Status:
                    </strong>{" "}
                    {account.status}
                  </p>

                </>
              ) : (
                <>

                  <p>
                    No account found.
                  </p>

                  <button
                    onClick={
                      handleCreateAccount
                    }
                  >
                    Create Savings Account
                  </button>

                </>
              )}

            </div>

            <div className="profile-section">

              <h3>
                Quick Summary
              </h3>

              <p>
                <strong>
                  Transactions:
                </strong>{" "}
                {transactions.length}
              </p>

              <p>
                <strong>
                  Beneficiaries:
                </strong>{" "}
                {beneficiaries.length}
              </p>

              <p>
                <strong>
                  Loan Requests:
                </strong>{" "}
                {loans.length}
              </p>

            </div>

          </>
        )}

        {/* =====================================================
            ACCOUNT
        ===================================================== */}

        {activePage === "Account" && (
          <>

            <div className="profile-section">

              <h3>
                Account Details
              </h3>

              {account ? (
                <>

                  <p>
                    <strong>
                      Account ID:
                    </strong>{" "}
                    {account.id}
                  </p>

                  <p>
                    <strong>
                      Account Number:
                    </strong>{" "}
                    {account.account_number}
                  </p>

                  <p>
                    <strong>
                      Account Type:
                    </strong>{" "}
                    {account.account_type}
                  </p>

                  <p>
                    <strong>
                      Balance:
                    </strong>{" "}
                    ₹{account.balance}
                  </p>

                  <p>
                    <strong>
                      Status:
                    </strong>{" "}
                    {account.status}
                  </p>

                </>
              ) : (
                <>

                  <p>
                    No account found.
                  </p>

                  <button
                    onClick={
                      handleCreateAccount
                    }
                  >
                    Create Savings Account
                  </button>

                </>
              )}

            </div>

            {account && (
              <>

                {/* =====================================================
                    DEPOSIT
                ===================================================== */}

                <div className="profile-section">

                  <h3>
                    Add Balance
                  </h3>

                  <form onSubmit={handleDeposit}>

                    <div className="form-group">

                      <label>
                        Deposit Amount
                      </label>

                      <input
                        type="number"
                        placeholder="Enter amount"
                        value={depositAmount}
                        onChange={(e) =>
                          setDepositAmount(
                            e.target.value
                          )
                        }
                        min="1"
                        step="0.01"
                        required
                      />

                    </div>

                    <button type="submit">
                      Deposit Money
                    </button>

                  </form>

                  {depositMessage && (
                    <p>
                      <strong>
                        {depositMessage}
                      </strong>
                    </p>
                  )}

                </div>

                {/* =====================================================
                    WITHDRAW
                ===================================================== */}

                <div className="profile-section">

                  <h3>
                    Withdraw Money
                  </h3>

                  <form onSubmit={handleWithdraw}>

                    <div className="form-group">

                      <label>
                        Withdrawal Amount
                      </label>

                      <input
                        type="number"
                        placeholder="Enter withdrawal amount"
                        value={withdrawAmount}
                        onChange={(e) =>
                          setWithdrawAmount(
                            e.target.value
                          )
                        }
                        min="1"
                        step="0.01"
                        required
                      />

                    </div>

                    <button type="submit">
                      Withdraw Money
                    </button>

                  </form>

                  {withdrawMessage && (
                    <p>
                      <strong>
                        {withdrawMessage}
                      </strong>
                    </p>
                  )}

                </div>

              </>
            )}

          </>
        )}

        {/* =====================================================
            BENEFICIARIES
        ===================================================== */}

        {activePage === "Beneficiaries" && (
          <>

            <div className="profile-section">

              <h3>
                Beneficiary Management
              </h3>

              <form
                onSubmit={
                  handleCreateBeneficiary
                }
              >

                <div className="form-group">

                  <label>
                    Beneficiary Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter beneficiary name"
                    value={beneficiaryName}
                    onChange={(e) =>
                      setBeneficiaryName(
                        e.target.value
                      )
                    }
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    Account Number
                  </label>

                  <input
                    type="text"
                    placeholder="Enter account number"
                    value={
                      beneficiaryAccountNumber
                    }
                    onChange={(e) =>
                      setBeneficiaryAccountNumber(
                        e.target.value
                      )
                    }
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    Bank Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter bank name"
                    value={beneficiaryBankName}
                    onChange={(e) =>
                      setBeneficiaryBankName(
                        e.target.value
                      )
                    }
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    IFSC Code
                  </label>

                  <input
                    type="text"
                    placeholder="Enter IFSC code"
                    value={beneficiaryIfscCode}
                    onChange={(e) =>
                      setBeneficiaryIfscCode(
                        e.target.value
                      )
                    }
                    required
                  />

                </div>

                <button type="submit">
                  Add Beneficiary
                </button>

              </form>

              {beneficiaryMessage && (
                <p>
                  <strong>
                    {beneficiaryMessage}
                  </strong>
                </p>
              )}

            </div>

            {/* =====================================================
                MY BENEFICIARIES
            ===================================================== */}

            <div className="profile-section">

              <h3>
                My Beneficiaries
              </h3>

              {deleteBeneficiaryMessage && (
                <p>
                  <strong>
                    {deleteBeneficiaryMessage}
                  </strong>
                </p>
              )}

              {beneficiaries.length === 0 ? (
                <p>
                  No beneficiaries found.
                </p>
              ) : (
                <div
                  style={{
                    overflowX: "auto",
                  }}
                >

                  <table>

                    <thead>

                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Account Number</th>
                        <th>Bank</th>
                        <th>IFSC</th>
                        <th>Action</th>
                      </tr>

                    </thead>

                    <tbody>

                      {beneficiaries.map(
                        (beneficiary) => (
                          <tr
                            key={
                              beneficiary.id
                            }
                          >

                            <td>
                              {beneficiary.id}
                            </td>

                            <td>
                              {
                                beneficiary.beneficiary_name
                              }
                            </td>

                            <td>
                              {
                                beneficiary.account_number
                              }
                            </td>

                            <td>
                              {
                                beneficiary.bank_name
                              }
                            </td>

                            <td>
                              {
                                beneficiary.ifsc_code
                              }
                            </td>

                            <td>

                              <button
                                onClick={() =>
                                  handleDeleteBeneficiary(
                                    beneficiary.id
                                  )
                                }
                                style={{
                                  background:
                                    "#dc3545",
                                  width: "auto",
                                  marginTop: 0,
                                }}
                              >
                                Delete
                              </button>

                            </td>

                          </tr>
                        )
                      )}

                    </tbody>

                  </table>

                </div>
              )}

            </div>

          </>
        )}

        {/* =====================================================
            FUND TRANSFER
        ===================================================== */}

        {activePage === "Fund Transfer" && (
          <div className="profile-section">

            <h3>
              Fund Transfer
            </h3>

            <form onSubmit={handleTransfer}>

              <div className="form-group">

                <label>
                  Receiver Account Number
                </label>

                <input
                  type="text"
                  placeholder="Enter receiver account number"
                  value={receiverAccountNumber}
                  onChange={(e) =>
                    setReceiverAccountNumber(
                      e.target.value
                    )
                  }
                  required
                />

              </div>

              <div className="form-group">

                <label>
                  Amount
                </label>

                <input
                  type="number"
                  placeholder="Enter amount"
                  value={transferAmount}
                  onChange={(e) =>
                    setTransferAmount(
                      e.target.value
                    )
                  }
                  min="1"
                  step="0.01"
                  required
                />

              </div>

              <button type="submit">
                Transfer Money
              </button>

            </form>

            {transferMessage && (
              <p>
                <strong>
                  {transferMessage}
                </strong>
              </p>
            )}

          </div>
        )}

        {/* =====================================================
            TRANSACTIONS
        ===================================================== */}

        {activePage === "Transactions" && (
          <div className="profile-section">

            <h3>
              Transaction History
            </h3>

            {transactions.length === 0 ? (
              <p>
                No transactions found.
              </p>
            ) : (
              <div
                style={{
                  overflowX: "auto",
                }}
              >

                <table>

                  <thead>

                    <tr>
                      <th>ID</th>
                      <th>Sender</th>
                      <th>Receiver</th>
                      <th>Amount</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>

                  </thead>

                  <tbody>

                    {transactions.map(
                      (transaction) => (
                        <tr
                          key={
                            transaction.id
                          }
                        >

                          <td>
                            {transaction.id}
                          </td>

                          <td>
                            {
                              transaction.sender_account_id ??
                              "-"
                            }
                          </td>

                          <td>
                            {
                              transaction.receiver_account_id ??
                              "-"
                            }
                          </td>

                          <td>
                            ₹{transaction.amount}
                          </td>

                          <td>
                            {
                              transaction.transaction_type
                            }
                          </td>

                          <td>
                            {
                              transaction.status
                            }
                          </td>

                          <td>
                            {transaction.created_at
                              ? new Date(
                                  transaction.created_at
                                ).toLocaleString()
                              : "-"}
                          </td>

                        </tr>
                      )
                    )}

                  </tbody>

                </table>

              </div>
            )}

          </div>
        )}

        {/* =====================================================
            LOANS
        ===================================================== */}

        {activePage === "Loans" && (
          <>

            <div className="profile-section">

              <h3>
                Loan Request
              </h3>

              <form
                onSubmit={
                  handleLoanRequest
                }
              >

                <div className="form-group">

                  <label>
                    Loan Type
                  </label>

                  <select
                    value={loanType}
                    onChange={(e) =>
                      setLoanType(
                        e.target.value
                      )
                    }
                    required
                  >

                    <option value="">
                      Select Loan Type
                    </option>

                    <option value="Personal Loan">
                      Personal Loan
                    </option>

                    <option value="Home Loan">
                      Home Loan
                    </option>

                    <option value="Education Loan">
                      Education Loan
                    </option>

                    <option value="Vehicle Loan">
                      Vehicle Loan
                    </option>

                  </select>

                </div>

                <div className="form-group">

                  <label>
                    Loan Amount
                  </label>

                  <input
                    type="number"
                    placeholder="Enter loan amount"
                    value={loanAmount}
                    onChange={(e) =>
                      setLoanAmount(
                        e.target.value
                      )
                    }
                    min="1"
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    Tenure (Months)
                  </label>

                  <input
                    type="number"
                    placeholder="Enter tenure in months"
                    value={loanTenure}
                    onChange={(e) =>
                      setLoanTenure(
                        e.target.value
                      )
                    }
                    min="1"
                    required
                  />

                </div>

                <button type="submit">
                  Apply for Loan
                </button>

              </form>

              {loanMessage && (
                <p>
                  <strong>
                    {loanMessage}
                  </strong>
                </p>
              )}

            </div>

            {/* =====================================================
                MY LOAN REQUESTS
            ===================================================== */}

            <div className="profile-section">

              <h3>
                My Loan Requests
              </h3>

              {loans.length === 0 ? (
                <p>
                  No loan requests found.
                </p>
              ) : (
                <div
                  style={{
                    overflowX: "auto",
                  }}
                >

                  <table>

                    <thead>

                      <tr>
                        <th>ID</th>
                        <th>Loan Type</th>
                        <th>Amount</th>
                        <th>Tenure</th>
                        <th>Status</th>
                      </tr>

                    </thead>

                    <tbody>

                      {loans.map((loan) => (
                        <tr
                          key={loan.id}
                        >

                          <td>
                            {loan.id}
                          </td>

                          <td>
                            {loan.loan_type}
                          </td>

                          <td>
                            ₹{loan.amount}
                          </td>

                          <td>
                            {loan.tenure} Months
                          </td>

                          <td>
                            {loan.status}
                          </td>

                        </tr>
                      ))}

                    </tbody>

                  </table>

                </div>
              )}

            </div>

          </>
        )}

        {/* =====================================================
            LOGOUT
        ===================================================== */}

        <button
          onClick={handleLogout}
          style={{
            marginTop: "25px",
            background: "#dc3545",
          }}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default App;