#!/bin/bash

# --- Function to display instructions for Setup 1 ---
show_setup_1() {
    clear
    echo "------------------------------------------------------------------"
    echo "--- Instructions for Setup 1: Local Storage ---"
    echo "------------------------------------------------------------------"
    echo "Please open FOUR separate terminals and run one command in each."
    echo ""
    echo "  # Terminal 1 (Profile App):"
    echo "  cd remotes/profile-app && npm start"
    echo ""
    echo "  # Terminal 2 (Shop App):"
    echo "  cd remotes/shop-app && npm start"
    echo ""
    echo "  # Terminal 3 (Auth Server):"
    echo "  cd setup-1-localstorage/auth-server && npm start"
    echo ""
    echo "  # Terminal 4 (Shell Host):"
    echo "  cd setup-1-localstorage/shell-host && npm start"
    echo ""
    echo "------------------------------------------------------------------"
    echo ">>> Once all servers are running, access the application at http://localhost:3000"
    echo ">>> When you are finished, press Ctrl+C in each terminal to stop the servers."
    echo "------------------------------------------------------------------"
}

# --- Function to display instructions for Setup 2 ---
show_setup_2() {
    clear
    echo "------------------------------------------------------------------"
    echo "--- Instructions for Setup 2: Shared Cookies ---"
    echo "------------------------------------------------------------------"
    echo "Please open FOUR separate terminals and run one command in each."
    echo ""
    echo "  # Terminal 1 (Profile App):"
    echo "  cd remotes/profile-app && npm start"
    echo ""
    echo "  # Terminal 2 (Shop App):"
    echo "  cd remotes/shop-app && npm start"
    echo ""
    echo "  # Terminal 3 (Auth Server):"
    echo "  cd setup-2-cookies/auth-server && npm start"
    echo ""
    echo "  # Terminal 4 (Shell Host):"
    echo "  cd setup-2-cookies/shell-host && npm start"
    echo ""
    echo "------------------------------------------------------------------"
    echo ">>> Once all servers are running, access the application at http://localhost:3000"
    echo ">>> When you are finished, press Ctrl+C in each terminal to stop the servers."
    echo "------------------------------------------------------------------"
}

# --- Function to display instructions for Setup 3 ---
show_setup_3() {
    clear
    echo "------------------------------------------------------------------"
    echo "--- Instructions for Setup 3: Backend-for-Frontend (BFF) ---"
    echo "------------------------------------------------------------------"
    echo "Please open FIVE separate terminals and run one command in each."
    echo ""
    echo "  # Terminal 1 (Profile App):"
    echo "  cd remotes/profile-app && npm start"
    echo ""
    echo "  # Terminal 2 (Shop App):"
    echo "  cd remotes/shop-app && npm start"
    echo ""
    echo "  # Terminal 3 (Internal Auth Provider):"
    echo "  cd setup-3-bff/auth-provider && npm start"
    echo ""
    echo "  # Terminal 4 (BFF Server):"
    echo "  cd setup-3-bff/shell-bff && npm run serve"
    echo ""
    echo "  # Terminal 5 (BFF Shell - Frontend Dev Server):"
    echo "  cd setup-3-bff/shell-bff && npm start"
    echo ""
    echo "------------------------------------------------------------------"
    echo ">>> Once all servers are running, access the application at http://localhost:3000"
    echo ">>> When you are finished, press Ctrl+C in each terminal to stop the servers."
    echo "------------------------------------------------------------------"
}


# --- Main Menu Logic ---
main_menu() {
    while true; do
        echo -e "\n\n--- Manual Experiment Runner ---"
        echo "This script provides the commands to run each experiment manually."
        echo "The servers will run in the foreground in their own terminals."
        echo ""
        echo "Please choose an experiment:"
        echo "  1) Setup 1: Local Storage"
        echo "  2) Setup 2: Shared Cookies"
        echo "  3) Setup 3: Backend-for-Frontend (BFF)"
        echo "  4) Exit"
        echo "-----------------------------"
        read -p "Enter your choice [1-4]: " choice

        case $choice in
            1) show_setup_1 ;;
            2) show_setup_2 ;;
            3) show_setup_3 ;;
            4) exit 0 ;;
            *) echo "Invalid choice." ;;
        esac

        read -p "Press [Enter] to return to the menu..."
    done
}

# --- Script Entry Point ---
main_menu
