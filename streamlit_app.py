import streamlit as st
import streamlit.components.v1 as components
import os
import http.server
import socketserver
import threading
import time

# Function to start the static file server
def start_server(path, port):
    os.chdir(path)
    handler = http.server.SimpleHTTPRequestHandler
    with socketserver.TCPServer(("", port), handler) as httpd:
        print(f"Serving at port {port}")
        httpd.serve_forever()

# Configuration
PORT = 8001
DIST_DIR = os.path.join(os.path.dirname(__file__), "dist")

# Start server in a background thread if not already running
if 'server_started' not in st.session_state:
    thread = threading.Thread(target=start_server, args=(DIST_DIR, PORT), daemon=True)
    thread.start()
    st.session_state['server_started'] = True
    # Give the server a moment to start
    time.sleep(1)

# Streamlit UI
st.set_page_config(
    page_title="Social Gravity",
    page_icon="🌌",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Hide Streamlit header/footer for a cleaner look
st.markdown("""
    <style>
        #MainMenu {visibility: hidden;}
        header {visibility: hidden;}
        footer {visibility: hidden;}
        .stApp { margin: 0; padding: 0; }
        iframe { border: none; }
    </style>
""", unsafe_allow_html=True)

# Embed the React app
components.iframe(f"http://localhost:{PORT}", height=800, scrolling=True)
