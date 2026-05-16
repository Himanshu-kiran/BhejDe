# Inventory Items Manager

A full-stack inventory management application built with **React** and **.NET 8 Web API**.

## Features
- **Inventory List**: View all items with SKU and current Quantity.
- **Stock Status Tracking**: 
  - Out of Stock (0)
  - Low Stock (< 10)
  - In Stock (≥ 10)
- **Add Items**: Form to add new inventory items with automatic status calculation.

---

## Technical Stack
- **Frontend**: React (Vite), Axios, Lucide React (Icons), Vanilla CSS.
- **Backend**: .NET 8 Web API, Entity Framework Core (SQLite).

---

## Setup Instructions

### Backend
1. `cd InventoryAPI`
2. `dotnet run`
   *API will start at `http://localhost:5000`. Database is SQLite (`inventory.db`).*

### Frontend
1. `cd inventory-ui`
2. `npm install`
3. `npm run dev`
   *Runs at `http://localhost:5173`.*

---

## Decisions & Assumptions
- **Calculated Status**: Stock status is calculated in the backend model for consistency.
- **SQLite**: Used for easy setup without needing a separate database server.
- **Styling**: Modern dark theme using CSS variables and flexbox/grid.

---

## Submission Info
- **Project**: Inventory Items Manager
- **Name**: Himanshu Kiran