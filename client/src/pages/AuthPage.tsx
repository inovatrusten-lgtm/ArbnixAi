import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Zap, Loader2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const countries = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany",
  "France", "Nigeria", "South Africa", "India", "China", "Japan",
  "Brazil", "Mexico", "Spain", "Italy", "Netherlands", "Singapore",
  "United Arab Emirates", "Saudi Arabia", "Ghana", "Kenya"
];

const signUpSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string()
    .min(10, "Password must be at least 10 characters")
    .regex(/[A-Z]/, "Password must contain uppercase letter")
    .regex(/[a-z]/, "Password must contain lowercase letter")
    .regex(/[0-9]/, "Password must contain a number")
    .regex(/[@$!%*?&#]/, "Password must contain special character"),
  country: z.string().min(1, "Please select a country"),
  countryCode: z.string().min(1, "Country code required"),
  mobile: z.string().min(5, "Mobile number is required"),
  referralCode: z.string().optional(),
  terms: z.boolean().refine(val => val === true, "You must agree to the terms"),
});

const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type SignUpFormData = z.infer<typeof signUpSchema>;
type SignInFormData = z.infer<typeof signInSchema>;

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signup");
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const signUpForm = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      country: "",
      countryCode: "+00",
      mobile: "",
      referralCode: "",
      terms: false,
    },
  });

  const signInForm = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const signUpMutation = useMutation({
    mutationFn: async (data: SignUpFormData) => {
      const res = await apiRequest("POST", "/api/register", {
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        country: data.country,
        mobile: `${data.countryCode}${data.mobile}`,
        referralCode: data.referralCode || undefined,
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({ title: "Account created successfully!" });
    },
    onError: (error: Error) => {
      toast({ title: "Registration failed", description: error.message, variant: "destructive" });
    },
  });

  const signInMutation = useMutation({
    mutationFn: async (data: SignInFormData) => {
      const res = await apiRequest("POST", "/api/login", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({ title: "Welcome back!" });
    },
    onError: (error: Error) => {
      toast({ title: "Login failed", description: error.message, variant: "destructive" });
    },
  });

  const onSignUp = (data: SignUpFormData) => signUpMutation.mutate(data);
  const onSignIn = (data: SignInFormData) => signInMutation.mutate(data);

  return (
    <div className="min-h-screen bg-[#0b0e14] text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 bg-[#00a3ff] rounded-xl flex items-center justify-center">
            <Zap size={20} className="text-white fill-white" />
          </div>
          <span className="text-xl font-bold">ArbniX</span>
          <span className="text-xs text-gray-500 ml-1">AI POWERED</span>
        </div>

        <div className="flex bg-[#11161d] rounded-full p-1 mb-6">
          <button
            data-testid="tab-signin"
            onClick={() => setActiveTab("signin")}
            className={`flex-1 py-3 text-sm font-medium rounded-full transition-all ${
              activeTab === "signin"
                ? "bg-[#1e242c] text-white"
                : "text-gray-400"
            }`}
          >
            Sign In
          </button>
          <button
            data-testid="tab-signup"
            onClick={() => setActiveTab("signup")}
            className={`flex-1 py-3 text-sm font-medium rounded-full transition-all ${
              activeTab === "signup"
                ? "bg-[#1e242c] text-white"
                : "text-gray-400"
            }`}
          >
            Sign Up
          </button>
        </div>

        <div className="bg-[#11161d] border border-[#1e242c] rounded-2xl p-6">
          {activeTab === "signup" ? (
            <>
              <h2 className="text-2xl font-bold text-center mb-2">Create Account</h2>
              <p className="text-gray-400 text-sm text-center mb-6">
                Start your arbitrage trading journey
              </p>

              <Form {...signUpForm}>
                <form onSubmit={signUpForm.handleSubmit(onSignUp)} className="space-y-4">
                  <FormField
                    control={signUpForm.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Full Name</FormLabel>
                        <FormControl>
                          <Input
                            data-testid="input-fullname"
                            placeholder="John Doe"
                            className="bg-[#0b0e14] border-[#1e242c] text-white"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={signUpForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Email Address</FormLabel>
                        <FormControl>
                          <Input
                            data-testid="input-email"
                            type="email"
                            placeholder="trader@example.com"
                            className="bg-[#0b0e14] border-[#1e242c] text-white"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={signUpForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              data-testid="input-password"
                              type={showPassword ? "text" : "password"}
                              placeholder="••••••••••"
                              className="bg-[#0b0e14] border-[#1e242c] text-white pr-10"
                              {...field}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                            >
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </FormControl>
                        <p className="text-xs text-gray-500 mt-1">
                          Min 10 chars with uppercase, lowercase, number & special character
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={signUpForm.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Country</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-country" className="bg-[#0b0e14] border-[#1e242c] text-white">
                              <SelectValue placeholder="Select your country" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-[#11161d] border-[#1e242c]">
                            {countries.map((c) => (
                              <SelectItem key={c} value={c} className="text-white">
                                {c}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div>
                    <FormLabel className="text-gray-300">Mobile Number</FormLabel>
                    <div className="flex gap-2 mt-2">
                      <FormField
                        control={signUpForm.control}
                        name="countryCode"
                        render={({ field }) => (
                          <FormItem className="w-20">
                            <FormControl>
                              <Input
                                data-testid="input-country-code"
                                placeholder="+00"
                                className="bg-[#0b0e14] border-[#1e242c] text-white text-center"
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={signUpForm.control}
                        name="mobile"
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Input
                                data-testid="input-mobile"
                                placeholder="1234567890"
                                className="bg-[#0b0e14] border-[#1e242c] text-white"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Enter mobile number without country code
                    </p>
                  </div>

                  <FormField
                    control={signUpForm.control}
                    name="referralCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Referral Code (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            data-testid="input-referral"
                            placeholder="6535609"
                            className="bg-[#0b0e14] border-[#1e242c] text-white"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={signUpForm.control}
                    name="terms"
                    render={({ field }) => (
                      <FormItem className="flex items-start gap-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            data-testid="checkbox-terms"
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-1 border-gray-500 data-[state=checked]:bg-[#00a3ff] data-[state=checked]:border-[#00a3ff]"
                          />
                        </FormControl>
                        <FormLabel className="text-sm text-gray-400 font-normal">
                          I agree to the{" "}
                          <a href="#" className="text-[#00a3ff]">Terms of Service</a>
                          {" "}and{" "}
                          <a href="#" className="text-[#00a3ff]">Privacy Policy</a>
                        </FormLabel>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    data-testid="button-signup"
                    type="submit"
                    disabled={signUpMutation.isPending}
                    className="w-full h-12 bg-[#00a3ff] hover:bg-[#0090e0] text-white font-semibold rounded-xl"
                  >
                    {signUpMutation.isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      "Send Verification Code"
                    )}
                  </Button>
                </form>
              </Form>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-center mb-2">Welcome Back</h2>
              <p className="text-gray-400 text-sm text-center mb-6">
                Sign in to your trading account
              </p>

              <Form {...signInForm}>
                <form onSubmit={signInForm.handleSubmit(onSignIn)} className="space-y-4">
                  <FormField
                    control={signInForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Email Address</FormLabel>
                        <FormControl>
                          <Input
                            data-testid="input-signin-email"
                            type="email"
                            placeholder="trader@example.com"
                            className="bg-[#0b0e14] border-[#1e242c] text-white"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={signInForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              data-testid="input-signin-password"
                              type={showPassword ? "text" : "password"}
                              placeholder="••••••••••"
                              className="bg-[#0b0e14] border-[#1e242c] text-white pr-10"
                              {...field}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                            >
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    data-testid="button-signin"
                    type="submit"
                    disabled={signInMutation.isPending}
                    className="w-full h-12 bg-[#00a3ff] hover:bg-[#0090e0] text-white font-semibold rounded-xl"
                  >
                    {signInMutation.isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      "Sign In"
                    )}
                  </Button>

                  <p className="text-center text-sm text-gray-400">
                    <a href="#" className="text-[#00a3ff]">Forgot password?</a>
                  </p>
                </form>
              </Form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
