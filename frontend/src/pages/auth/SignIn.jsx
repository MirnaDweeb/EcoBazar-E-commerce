import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    CaretRightIcon,
    Eye,
    EyeSlash,
    HouseIcon,
} from "@phosphor-icons/react";
import authService from "../../api/authService";

export default function Login() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            await authService.login(email, password);
            navigate("/");
        } catch (err) {
            setError(err.message || "Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className='bg-[url(/images/shopHero.jpg)] bg-cover bg-center'> 
                <div className='bg-dark bg-opacity-50 text-white w-100'>
                    <div className="py-3 px-3 d-flex align-items-center gap-3 fs-5 container m-auto">
                        <HouseIcon /> Account <CaretRightIcon /> Sign In
                    </div>
                </div>
            </div>
            <div className='d-flex justify-content-center align-items-center min-vh-80 bg-light'>
                <div className='w-100' style={{ maxWidth: "448px" }}>
                    <div className='bg-white shadow-sm rounded-4 p-4'>
                        <h2 className='fs-1 fw-semibold text-center mb-4'>
                            Sign In
                        </h2>

                        {error && (
                            <div className="alert alert-danger small py-2 mb-3">
                                {error}
                            </div>
                        )}

                        <form className='d-flex flex-column gap-4' onSubmit={handleSubmit}>
                            <input
                                type='email'
                                name='email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='Email'
                                className='form-control rounded-pill py-3 px-4'
                                required
                            />

                            <div className='position-relative'>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name='password'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder='Password'
                                    className='form-control rounded-pill py-3 px-4 pe-5'
                                    required
                                />
                                <button
                                    type='button'
                                    onClick={() => setShowPassword(!showPassword)}
                                    className='position-absolute top-50 translate-middle-y end-0 me-3 bg-transparent border-0 text-secondary'
                                >
                                    {showPassword ? (
                                        <EyeSlash size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>

                            <div className='d-flex justify-content-between align-items-center small'>
                                <label className='d-flex align-items-center gap-2'>
                                    <input
                                        type='checkbox'
                                        className='form-check-input mt-0'
                                    />
                                    Remember me
                                </label>
                                <Link
                                    to='/forgot-password'
                                    className='text-success text-decoration-none'
                                >
                                    Forgot Password?
                                </Link>
                            </div>

                            <button
                                type='submit'
                                disabled={loading}
                                className='btn btn-success w-100 py-3 rounded-pill fw-medium'
                            >
                                {loading ? "Logging in..." : "Login"}
                            </button>

                            <p className='text-center small text-secondary mb-0'>
                                Don’t have an account?{" "}
                                <Link
                                    to='/signup'
                                    className='text-success fw-medium text-decoration-none'
                                >
                                    Register
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}