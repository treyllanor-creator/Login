
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PhilEco - Login</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: white;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        .header {
            background-color: #152D38;
            padding: 15px 30px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }

        .logo {
            color: #4CAF50;
            font-size: 20px;
            font-weight: bold;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .main-container {
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .login-card {
            background: white;
            border-radius: 15px;
            padding: 0;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
            max-width: 400px;
            width: 100%;
            border: 3px solid #4CAF50;
            overflow: hidden;
        }

        .card-header {
            background: #307F40;
            color: white;
            padding: 20px;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 5px;
        }

        .card-header h1 {
            font-size: 20px;
            font-weight: 600;
            margin: 0;
        }

        .card-header small {
            font-size: 12px;
            opacity: 0.9;
        }

        .card-body {
            padding: 30px;
        }

        .welcome-title {
            font-size: 24px;
            color: #4CAF50;
            text-align: center;
            margin-bottom: 25px;
            font-weight: 600;
        }

        .form-section {
            margin-bottom: 20px;
        }

        .form-section label {
            display: block;
            color: #666;
            font-size: 14px;
            margin-bottom: 8px;
        }

        .input-group {
            position: relative;
        }

        .form-input {
            width: 100%;
            padding: 12px 15px;
            border: 2px solid #ddd;
            border-radius: 8px;
            font-size: 14px;
            transition: all 0.3s ease;
            background: #f9f9f9;
        }

        .form-input:focus {
            outline: none;
            border-color: #4CAF50;
            background: white;
            box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.1);
        }

        .password-input {
            padding-right: 45px;
        }

        .password-toggle {
            position: absolute;
            right: 15px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            cursor: pointer;
            color: #666;
            font-size: 16px;
        }

        .form-options {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 15px 0;
            font-size: 14px;
        }

        .remember-me {
            display: flex;
            align-items: center;
            gap: 8px;
            color: #666;
        }

        .remember-me input {
            width: 16px;
            height: 16px;
        }

        .forgot-password {
            color: #4CAF50;
            text-decoration: none;
            font-weight: 500;
        }

        .forgot-password:hover {
            text-decoration: underline;
        }

        .login-btn {
            width: 100%;
            background: #4CAF50;
            color: white;
            border: none;
            padding: 15px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 20px;
        }

        .login-btn:hover {
            background: #45a049;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(76, 175, 80, 0.3);
        }

        .social-login {
            text-align: center;
        }

        .social-divider {
            color: #999;
            font-size: 14px;
            margin-bottom: 15px;
        }

        .social-buttons {
            display: flex;
            gap: 10px;
            justify-content: center;
            margin-bottom: 20px;
        }

        .social-btn {
            width: 50px;
            height: 50px;
            border: 2px solid #ddd;
            border-radius: 50%;
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 20px;
        }

        .social-btn:hover {
            border-color: #4CAF50;
            transform: translateY(-2px);
        }

        .signup-link {
            text-align: center;
            color: #666;
            font-size: 14px;
        }

        .signup-link a {
            color: #4CAF50;
            text-decoration: none;
            font-weight: 600;
        }

        .signup-link a:hover {
            text-decoration: underline;
        }

        @media (max-width: 480px) {
            .login-card {
                margin: 10px;
            }

            .card-body {
                padding: 20px;
            }
        }
    </style>
</head>

<body>
        <div class="header">
            <div class="logo">
                <img src="images/PhilEco_Logo.png" alt="PHILECO Logo" style="height:50px;">
            </div>
        </div>

        <div class="main-container">
            <div class="login-card">
                <div class="card-header">
                    <div class="logo">
                        <img src="images/PhilEco_Logo.png" alt="PHILECO Logo" style="height:50px;">
                    </div>
                </div>

                <div class="card-body">
                    <h2 class="welcome-title">WELCOME BACK!</h2>

                    <form id="loginForm">
                        <div class="form-section">
                            <label>Log in your account</label>
                            <input type="email" class="form-input" placeholder="Username or gmail account" required>
                        </div>

                        <div class="form-section">
                            <label>Enter your password</label>
                            <div class="input-group">
                                <input type="password" class="form-input password-input" id="password"
                                    placeholder="Password" required>
                                <button type="button" class="password-toggle" onclick="togglePassword()">👁️</button>
                            </div>
                        </div>

                        <div class="form-options">
                            <label class="remember-me">
                                <input type="checkbox"> Remember me
                            </label>
                            <a href="#" class="forgot-password">Forgot Password</a>
                        </div>

                        <button type="button" class="login-btn" onclick="window.location.href='Home.html'">Log In</button>
                    </form>

                    <div class="social-login">
                        <div class="social-divider">Or Continue With</div>
                        <div class="social-buttons">
                            <div class="social-btn" onclick="socialLogin('google')">G</div>
                            <div class="social-btn" onclick="socialLogin('facebook')">f</div>
                            <div class="social-btn" onclick="socialLogin('twitter')">🐦</div>
                        </div>
                        <div class="signup-link">
                            Don't have an account? <a href="Home.html">Sign Up</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <script>
            // Check if user came from role selection
            window.onload = function () {
                const selectedRole = sessionStorage.getItem('selectedRole');
                if (selectedRole) {
                    console.log('User selected role:', selectedRole);
                    // You can customize the interface based on role if needed
                }
            };

            function togglePassword() {
                const passwordInput = document.getElementById('password');
                const toggleBtn = document.querySelector('.password-toggle');

                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    toggleBtn.innerHTML = '👁️‍🗨️'; // Eye with indicator (password visible, click to hide)
                } else {
                    passwordInput.type = 'password';
                    toggleBtn.innerHTML = '👁️'; // Regular eye (password hidden, click to show)
                }
            }

            function socialLogin(provider) {
                alert(`Logging in with ${provider}...`);
                // Implement social login logic here
            }

            document.getElementById('loginForm').addEventListener('submit', function (e) {
                e.preventDefault();

                // Get form data
                const email = e.target.querySelector('input[type="email"]').value;
                const password = e.target.querySelector('input[type="password"]').value;
                const role = sessionStorage.getItem('selectedRole') || 'employee';

                // Simple validation (replace with actual authentication)
                if (email && password) {
                    // Store user session
                    sessionStorage.setItem('userEmail', email);
                    sessionStorage.setItem('userRole', role);
                    sessionStorage.setItem('isLoggedIn', 'true');

                    // Simulate successful login
                    alert(`Login successful as ${role}!`);

                    // Redirect to dashboard (you can create this page)
                    // window.location.href = 'dashboard.html';
                } else {
                    alert('Please fill in all fields');
                }
            });

            // Back to role selection
            function goBack() {
                window.location.href = 'Home.html';
            }
        </script>
</body>

</html>
