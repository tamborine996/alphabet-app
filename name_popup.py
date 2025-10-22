import tkinter as tk
from tkinter import messagebox

def greet_user():
    name = name_entry.get()
    if name:
        messagebox.showinfo("Greeting", f"Hello {name}!")
    else:
        messagebox.showwarning("Warning", "Please enter your name!")

# Create main window
root = tk.Tk()
root.title("Name Popup")
root.geometry("300x150")
root.resizable(False, False)

# Create and pack widgets
label = tk.Label(root, text="What's your name?", font=("Arial", 12))
label.pack(pady=20)

name_entry = tk.Entry(root, font=("Arial", 11), width=25)
name_entry.pack(pady=10)

# Bind Enter key to submit
name_entry.bind('<Return>', lambda event: greet_user())

submit_button = tk.Button(root, text="Submit", command=greet_user,
                         font=("Arial", 11), bg="#4CAF50", fg="white",
                         padx=20, pady=5)
submit_button.pack(pady=10)

# Focus on entry field
name_entry.focus()

# Run the application
root.mainloop()
