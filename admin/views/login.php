<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Famba Tours - Admin Login</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body {
            background: linear-gradient(135deg, #132B27 0%, #0A5A2C 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .login-container {
            width: 100%;
            max-width: 400px;
            padding: 20px;
        }

        .login-card {
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            padding: 40px;
        }

        .login-header {
            text-align: center;
            margin-bottom: 30px;
        }

        .logo-text {
            font-size: 28px;
            font-weight: bold;
            color: #132B27;
            margin-bottom: 5px;
        }

        .logo-accent {
            color: #3E7F5B;
        }

        .subtitle {
            color: #4B5F5A;
            font-size: 14px;
            margin-top: 5px;
        }

        .form-control {
            border: 1px solid #DCE5E1;
            border-radius: 6px;
            padding: 10px 15px;
            font-size: 14px;
            margin-bottom: 15px;
        }

        .form-control:focus {
            border-color: #3E7F5B;
            box-shadow: 0 0 0 3px rgba(62, 127, 91, 0.1);
        }

        .btn-login {
            background: #3E7F5B;
            border: none;
            color: white;
            padding: 10px 20px;
            border-radius: 6px;
            font-weight: 600;
            width: 100%;
            transition: background 0.3s;
            margin-top: 10px;
        }

        .btn-login:hover {
            background: #316649;
            color: white;
        }

        .alert {
            border-radius: 6px;
            margin-bottom: 20px;
            display: none;
        }

        .dev-credentials {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #DCE5E1;
            font-size: 12px;
            color: #4B5F5A;
            text-align: center;
        }

        .dev-credentials strong {
            display: block;
            margin-top: 5px;
            color: #132B27;
        }

        .loading-spinner {
            display: inline-block;
            margin-right: 8px;
        }
    </style>
</head>
<body>
    <div class="login-container">
        <div class="login-card">
            <!-- Header -->
            <div class="login-header">
                <div class="logo-text">
                    <span class="logo-accent">Famba</span> Tours
                </div>
                <p class="subtitle">Painel Administrativo</p>
            </div>

            <!-- Alert -->
            <div id="errorAlert" class="alert alert-danger alert-dismissible fade show" role="alert">
                <strong>Erro!</strong>
                <span id="errorMessage"></span>
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>

            <!-- Form -->
            <form id="loginForm" onsubmit="handleLogin(event)">
                <div class="mb-3">
                    <label for="email" class="form-label">Email</label>
                    <input 
                        type="email" 
                        class="form-control" 
                        id="email" 
                        placeholder="admin@fambatours.com" 
                        required
                    >
                </div>

                <div class="mb-3">
                    <label for="password" class="form-label">Senha</label>
                    <input 
                        type="password" 
                        class="form-control" 
                        id="password" 
                        placeholder="••••••••" 
                        required
                    >
                </div>

                <button type="submit" class="btn btn-login" id="submitBtn">
                    <span class="loading-spinner" id="spinner" style="display: none;">
                        <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    </span>
                    <span id="btnText">Entrar</span>
                </button>
            </form>

            <!-- Dev Credentials -->
            <div class="dev-credentials">
                <small><strong>Credenciais de Teste:</strong></small>
                <small>admin@fambatours.com / admin123</small>
            </div>
        </div>

        <!-- Footer Link -->
        <p style="text-align: center; color: white; margin-top: 30px; font-size: 14px;">
            <a href="<?php echo WEBSITE_URL; ?>" style="color: #E7B34C; text-decoration: none;">
                ← Voltar ao website
            </a>
        </p>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        async function handleLogin(event) {
            event.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const submitBtn = document.getElementById('submitBtn');
            const spinner = document.getElementById('spinner');
            const btnText = document.getElementById('btnText');

            // Mostrar loading
            submitBtn.disabled = true;
            spinner.style.display = 'inline-block';

            try {
                const response = await fetch('/admin/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email, password }),
                    credentials: 'include',
                });

                const data = await response.json();

                if (data.success) {
                    // Redirect ao dashboard
                    window.location.href = '/admin/dashboard';
                } else {
                    // Mostrar erro
                    document.getElementById('errorMessage').textContent = data.message || 'Erro ao fazer login';
                    document.getElementById('errorAlert').style.display = 'block';
                    submitBtn.disabled = false;
                    spinner.style.display = 'none';
                }
            } catch (error) {
                console.error('Erro:', error);
                document.getElementById('errorMessage').textContent = 'Erro de conexão. Tente novamente.';
                document.getElementById('errorAlert').style.display = 'block';
                submitBtn.disabled = false;
                spinner.style.display = 'none';
            }
        }

        // Auto-fill dev credentials
        document.addEventListener('DOMContentLoaded', function() {
            // Para testes, descomente:
            // document.getElementById('email').value = 'admin@fambatours.com';
            // document.getElementById('password').value = 'admin123';
        });
    </script>
</body>
</html>
