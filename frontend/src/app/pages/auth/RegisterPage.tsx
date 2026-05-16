import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { toast } from "sonner";

const registerSchema = z
	.object({
		username: z.string().min(2, "Username must be at least 2 characters"),
		email: z.string().email("Please enter a valid email address"),
		password: z.string().min(6, "Password must be at least 6 characters"),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords don't match",
		path: ["confirmPassword"],
	});

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterPage() {
	const [showPassword, setShowPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<RegisterFormData>({
		resolver: zodResolver(registerSchema),
	});

	const onSubmit = async (data: RegisterFormData) => {
		setIsLoading(true);

		try {
			const response = await fetch("http://localhost:8000/api/auth/register/", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					username: data.username,
					email: data.email,
					password: data.password,
				}),
			});

			if (!response.ok) {
				const err = await response.json();
				throw new Error(err?.detail || "Registration failed");
			}

			toast.success("Account created successfully!");
			navigate("/login");
		} catch (error: any) {
			toast.error(error.message || "Registration failed. Please try again.");
			console.error("Registration error:", error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="space-y-6">
			<div className="space-y-2 text-center">
				<h2 className="text-2xl font-semibold">Create an account</h2>
				<p className="text-sm text-slate-600">
					Enter your details to get started
				</p>
			</div>

			<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
				{/* USERNAME */}
				<div className="space-y-2">
					<Label htmlFor="username">Username</Label>
					<Input
						id="username"
						type="text"
						placeholder="johnsmith"
						{...register("username")}
						disabled={isLoading}
					/>
					{errors.username && (
						<p className="text-sm text-red-600">{errors.username.message}</p>
					)}
				</div>

				{/* EMAIL */}
				<div className="space-y-2">
					<Label htmlFor="email">Email</Label>
					<Input
						id="email"
						type="email"
						placeholder="you@example.com"
						{...register("email")}
						disabled={isLoading}
					/>
					{errors.email && (
						<p className="text-sm text-red-600">{errors.email.message}</p>
					)}
				</div>

				{/* PASSWORD */}
				<div className="space-y-2">
					<Label htmlFor="password">Password</Label>
					<div className="relative">
						<Input
							id="password"
							type={showPassword ? "text" : "password"}
							placeholder="••••••••"
							{...register("password")}
							disabled={isLoading}
						/>
						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
						>
							{showPassword ? (
								<EyeOff className="h-4 w-4" />
							) : (
								<Eye className="h-4 w-4" />
							)}
						</button>
					</div>
					{errors.password && (
						<p className="text-sm text-red-600">{errors.password.message}</p>
					)}
				</div>

				{/* CONFIRM PASSWORD */}
				<div className="space-y-2">
					<Label htmlFor="confirmPassword">Confirm Password</Label>
					<Input
						id="confirmPassword"
						type={showPassword ? "text" : "password"}
						placeholder="••••••••"
						{...register("confirmPassword")}
						disabled={isLoading}
					/>
					{errors.confirmPassword && (
						<p className="text-sm text-red-600">
							{errors.confirmPassword.message}
						</p>
					)}
				</div>

				{/* SUBMIT */}
				<Button type="submit" className="w-full" disabled={isLoading}>
					{isLoading ? (
						<>
							<Loader2 className="mr-2 h-4 w-4 animate-spin" />
							Creating account...
						</>
					) : (
						"Create account"
					)}
				</Button>
			</form>

			<div className="text-center text-sm">
				<span className="text-slate-600">Already have an account? </span>
				<Link
					to="/login"
					className="text-slate-900 font-medium hover:underline"
				>
					Sign in
				</Link>
			</div>
		</div>
	);
}
