"use client";
import { setData } from "@/redux/user/userSlice";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

function Login() {
  const dispatch = useDispatch();
  const router = useRouter();
  function handleSucees(credentialResponse) {
    let a = jwtDecode(credentialResponse.credential);
    console.log(a);
    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          let user = jwtDecode(credentialResponse.credential);
          fetch("/api/user/login", {
            method: "POST",
            body: JSON.stringify(user),
            credentials: "include",
          })
            .then((r) => r.json())
            .then((r) => {
              if (r.status === true) 
                {
                  console.log(r);
                  user.id = r.user.id
                  dispatch(setData(user));
                  router.push("/user/home");
                
                }
            })
            .catch((err) => console.log(err));
          resolve(user);
        }, 1000);
      }),
      {
        loading: "Loading...",
        success: (data) => {
          return `Welcome ${data.name} `;
        },
        error: "Error",
      },
    );
  }

  return (
    <>
      <div>
        <GoogleLogin
          onSuccess={(credential) => {
            handleSucees(credential);
          }}
          onError={() => {
            toast.error("login failed !!");
            console.log("Login Failed");
          }}
        />
      </div>
    </>
  );
}

export default Login;
