@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:wght@700;800;900&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 30 50% 97%;
    --foreground: 20 20% 15%;

    --card: 30 40% 99%;
    --card-foreground: 20 20% 15%;

    --popover: 30 40% 99%;
    --popover-foreground: 20 20% 15%;

    --primary: 8 85% 56%;
    --primary-foreground: 0 0% 100%;

    --secondary: 30 70% 52%;
    --secondary-foreground: 0 0% 100%;

    --muted: 30 30% 93%;
    --muted-foreground: 20 10% 45%;

    --accent: 145 40% 45%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 30 20% 88%;
    --input: 30 20% 88%;
    --ring: 8 85% 56%;

    --radius: 0.75rem;

    --warm-cream: 36 45% 95%;
    --warm-gold: 40 80% 55%;
    --warm-brown: 20 30% 25%;

    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }

  .dark {
    --background: 20 20% 10%;
    --foreground: 30 30% 95%;
    --card: 20 20% 12%;
    --card-foreground: 30 30% 95%;
    --popover: 20 20% 12%;
    --popover-foreground: 30 30% 95%;
    --primary: 8 85% 56%;
    --primary-foreground: 0 0% 100%;
    --secondary: 30 70% 52%;
    --secondary-foreground: 0 0% 100%;
    --muted: 20 15% 20%;
    --muted-foreground: 30 15% 65%;
    --accent: 145 40% 45%;
    --accent-foreground: 0 0% 100%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 20 15% 20%;
    --input: 20 15% 20%;
    --ring: 8 85% 56%;
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-family: 'Inter', sans-serif;
  }

  html {
    scroll-behavior: smooth;
  }
}
