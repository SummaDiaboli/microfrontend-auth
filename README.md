# Comparative Analysis of Authentication Patterns in Micro-Frontend Architectures

This project is a testbed created to analyze and compare three different authentication patterns for micro-frontend web applications. It contains fully implemented, isolated examples of each pattern, allowing for direct comparison of their security postures, complexity, and behavior.

This repository was developed for the research paper: *"Comparative Analysis of Zero Trust Authentication Patterns in Micro-Frontend Architectures"*.

## Project Overview

All frontend applications (the remote micro-frontends and the shell hosts) have been styled using **Tailwind CSS** and include more substantial content to facilitate performance testing.

## Project Structure

The project is organized into several independent applications that work together to form the experiments:

-   `/remotes`: Contains the two common micro-frontends (`profile-app` and `shop-app`) that are dynamically loaded by the shell applications. These act as the "content" of the main application.
-   `/setup-1-localstorage`: Contains a shell application and an auth server that implement the **JWT in Local Storage** pattern.
-   `/setup-2-cookies`: Contains a shell application and an auth server that implement the **JWT in an HttpOnly Cookie** pattern.
-   `/setup-3-bff`: Contains a combined shell/server application and an internal auth provider that implement the **Backend-for-Frontend (BFF)** pattern.

## How to Run the Experiments

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later recommended)
-   `npm` (included with Node.js)
-   A Unix-like shell (Linux, macOS, or WSL on Windows)

### Step 1: Install All Dependencies

A helper script has been created to install the `npm` dependencies for all 8 sub-projects. 

From the `microfrontend-auth-project` directory, run:

```bash
./install_all.sh
```

This will go into each application's folder and run `npm install`. This may take a few minutes.

### Step 2: Run an Experiment

A second script, `manual_runner.sh`, provides an interactive menu to display the commands needed for each experiment. This script **does not run the servers itself**; it only shows you the commands to run manually. This gives you full control to run the servers in the foreground and stop them reliably with `Ctrl+C`.

1.  **Start the runner:**
    ```bash
    ./manual_runner.sh
    ```

2.  **Choose an Experiment:** Select an option from the menu (1, 2, or 3).

3.  **Follow the Instructions:** The script will clear the screen and display the exact commands you need to run. Open the required number of new terminal windows and run one command in each.

4.  **Test the Application:** Once all servers for an experiment are running, you can access the shell application at `http://localhost:3000`.

5.  **Stop the Experiment:** To stop the servers, simply go to each terminal window and press `Ctrl+C`.

## Description of the Experiments

### 1. Setup 1: Local Storage

-   **Pattern:** The most common SPA pattern. After login, a JWT is returned to the client and stored in the browser's `localStorage`.
-   **Security Implication:** Simple to implement but highly vulnerable to Cross-Site Scripting (XSS), as any injected script can read and steal the token.

### 2. Setup 2: Shared Cookies

-   **Pattern:** The authentication server sets the JWT in an `HttpOnly` cookie. The browser automatically includes this cookie on subsequent requests.
-   **Security Implication:** Mitigates XSS-based token theft but can be vulnerable to Cross-Site Request Forgery (CSRF) if not configured with proper `SameSite` attributes.

### 3. Setup 3: Backend-for-Frontend (BFF)

-   **Pattern:** A server-side component (the BFF) acts as a secure intermediary. The frontend authenticates to the BFF, which then obtains a JWT from an internal auth provider. The JWT is stored in the BFF's server-side session, and the browser is given an opaque, `HttpOnly` session cookie (`connect.sid`).
-   **Security Implication:** The most secure pattern. The sensitive JWT never reaches the browser, making it immune to XSS theft, and the pattern inherently resists CSRF attacks.
