function updateResponseBox(elementId, content, status, explanation) {
  const responseContent = document.querySelector(
    `#${elementId} .response-content`
  );
  if (responseContent) {
    responseContent.innerHTML = `
      <div class="response-data">${content}</div>
      <div class="response-explanation">${explanation}</div>
    `;
    responseContent.className = `response-content ${status}`;
  }
}

function setLoading(elementId) {
  const responseContent = document.querySelector(
    `#${elementId} .response-content`
  );
  if (responseContent) {
    responseContent.innerHTML = "Sending request...";
    responseContent.className = "response-content loading";
  }
}

function sendGetHelloWorldRequest() {
  setLoading("get-response");

  fetch("http://localhost:5264/simple-get")
    .then((response) => response.json())
    .then((data) => {
      updateResponseBox(
        "get-response",
        `<strong>Response:</strong> ${JSON.stringify(data, null, 2)}`,
        "success",
        `<strong>Why it worked:</strong> This is a Simple GET Request. The server responded with the appropriate <code>Access-Control-Allow-Origin</code> header, allowing the browser to share the response with this origin. Simple requests (GET, HEAD, POST with simple headers) don't require a preflight check.`
      );
    })
    .catch((error) => {
      updateResponseBox(
        "get-response",
        `<strong>Error:</strong> ${error.message}`,
        "error",
        `<strong>Why it failed:</strong> The server did not include the <code>Access-Control-Allow-Origin</code> header in its response, or it didn't match this origin. The browser blocks the response to protect user data from unauthorized cross-origin access.`
      );
      console.error("Error:", error);
    });
}

function sendPostPreflightedNoCorsRequest() {
  setLoading("post-response");

  fetch("http://localhost:5264/preflighted-post-no-cors", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: 1, name: "Wakeel" }),
  })
    .then((response) => response.json())
    .then((data) => {
      updateResponseBox(
        "post-response",
        `<strong>Response:</strong> ${JSON.stringify(data, null, 2)}`,
        "success",
        `<strong>Why it worked:</strong> Even though this is a preflighted request (due to <code>Content-Type: application/json</code>), the server correctly handled the OPTIONS preflight and responded with appropriate CORS headers (<code>Access-Control-Allow-Origin</code>, <code>Access-Control-Allow-Methods</code>, <code>Access-Control-Allow-Headers</code>).`
      );
    })
    .catch((error) => {
      updateResponseBox(
        "post-response",
        `<strong>Error:</strong> ${error.message}`,
        "error",
        `<strong>Why it failed:</strong> This request requires a CORS preflight because it uses <code>Content-Type: application/json</code> (not a "simple" content type). The browser sent an OPTIONS request first, but the server didn't respond with the required CORS headers (<code>Access-Control-Allow-Origin</code>, <code>Access-Control-Allow-Methods</code>, <code>Access-Control-Allow-Headers</code>), so the actual POST was blocked.`
      );
      console.error("Error:", error);
    });
}

function sendPostPreflightedWithCorsRequest() {
  setLoading("post-cors-response");

  fetch("http://localhost:5264/preflighted-post-with-cors", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: 1, name: "Wakeel" }),
  })
    .then((response) => response.json())
    .then((data) => {
      updateResponseBox(
        "post-cors-response",
        `<strong>Response:</strong> ${JSON.stringify(data, null, 2)}`,
        "success",
        `<strong>Why it worked:</strong> The server is configured with proper CORS policy. When the browser sent the OPTIONS preflight request, the server responded with:<br>
        • <code>Access-Control-Allow-Origin</code> matching this origin<br>
        • <code>Access-Control-Allow-Methods</code> including POST<br>
        • <code>Access-Control-Allow-Headers</code> including Content-Type<br>
        This allowed the actual POST request to proceed.`
      );
    })
    .catch((error) => {
      updateResponseBox(
        "post-cors-response",
        `<strong>Error:</strong> ${error.message}`,
        "error",
        `<strong>Why it failed:</strong> The CORS preflight failed. The server needs to respond to the OPTIONS request with proper headers. Check that the CORS middleware is correctly configured and the endpoint has the CORS policy applied.`
      );
      console.error("Error:", error);
    });
}

function sendCredentialedPostNoCorsRequest() {
  setLoading("credentials-no-cors-response");

  fetch("http://localhost:5264/credentialed-post-with-no-cors", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ id: 1, name: "Wakeel" }),
  })
    .then((response) => response.json())
    .then((data) => {
      updateResponseBox(
        "credentials-no-cors-response",
        `<strong>Response:</strong> ${JSON.stringify(data, null, 2)}`,
        "success",
        `<strong>Why it worked:</strong> The server correctly configured CORS for credentialed requests with:<br>
        • <code>Access-Control-Allow-Credentials: true</code><br>
        • <code>Access-Control-Allow-Origin</code> set to the specific origin (not *)<br>
        Credentialed requests cannot use wildcard origins for security reasons.`
      );
    })
    .catch((error) => {
      updateResponseBox(
        "credentials-no-cors-response",
        `<strong>Error:</strong> ${error.message}`,
        "error",
        `<strong>Why it failed:</strong> Credentialed requests (<code>credentials: "include"</code>) have stricter CORS requirements:<br>
        • Server MUST include <code>Access-Control-Allow-Credentials: true</code><br>
        • <code>Access-Control-Allow-Origin</code> CANNOT be "*" - must be the exact origin<br>
        • The preflight must also include these headers<br>
        The server is missing the proper CORS configuration for credentialed requests.`
      );
      console.error("Error:", error);
    });
}

function sendCredentialedPostWithCorsRequest() {
  setLoading("credentials-cors-response");

  fetch("http://localhost:5264/credentialed-post-with-cors", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ id: 1, name: "Wakeel" }),
  })
    .then((response) => response.json())
    .then((data) => {
      updateResponseBox(
        "credentials-cors-response",
        `<strong>Response:</strong> ${JSON.stringify(data, null, 2)}`,
        "success",
        `<strong>Why it worked:</strong> The server has the "AllowCredentials" CORS policy properly configured:<br>
        • <code>Access-Control-Allow-Credentials: true</code> is set<br>
        • <code>Access-Control-Allow-Origin</code> specifies this exact origin<br>
        • Preflight response includes all required headers<br>
        This allows cookies and authorization headers to be sent cross-origin.`
      );
    })
    .catch((error) => {
      updateResponseBox(
        "credentials-cors-response",
        `<strong>Error:</strong> ${error.message}`,
        "error",
        `<strong>Why it failed:</strong> Even with CORS policy applied, credentialed requests can fail if:<br>
        • <code>Access-Control-Allow-Credentials: true</code> is missing<br>
        • Origin is set to "*" instead of specific origin<br>
        • The AllowCredentials policy isn't properly configured on the server<br>
        Check the server's CORS policy configuration.`
      );
      console.error("Error:", error);
    });
}

function sendPostPreflightedWithCachingRequest() {
  setLoading("preflighted-cached-response");

  fetch("http://localhost:5264/preflighted-cached", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: 1, name: "Wakeel" }),
  })
    .then((response) => response.json())
    .then((data) => {
      updateResponseBox(
        "preflighted-cached-response",
        `<strong>Response:</strong> ${JSON.stringify(data, null, 2)}`,
        "success",
        `<strong>Why it worked:</strong> The server included the <code>Access-Control-Max-Age</code> header in its OPTIONS response. This tells the browser to cache the preflight result for a specified number of seconds. Subsequent requests within this window won't trigger another OPTIONS preflight, improving performance.`
      );
    })
    .catch((error) => {
      updateResponseBox(
        "preflighted-cached-response",
        `<strong>Error:</strong> ${error.message}`,
        "error",
        `<strong>Why it failed:</strong> The request failed despite caching. This could be because the cache has expired, the server's CORS configuration changed, or the initial preflight itself failed. <code>Access-Control-Max-Age</code> only caches successful preflight results.`
      );
      console.error("Error:", error);
    });
}
