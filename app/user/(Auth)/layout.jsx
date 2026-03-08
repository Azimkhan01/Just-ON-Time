import { GoogleOAuthProvider } from "@react-oauth/google";

function layout({ children }) {
  return (
    <>
      {/* <p>this only show in login anfd signup</p> */}
      <GoogleOAuthProvider clientId="1041200628807-p8rrjqdntstjdp3ev6pdjkvs13g875vn.apps.googleusercontent.com">
        {children}
      </GoogleOAuthProvider>
      ;
    </>
  );
}

export default layout;
