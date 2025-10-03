import React from "react";
import { ChakraProvider, theme } from "@chakra-ui/react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/home";
import BookingPage from "./pages/Booking";

function App() {
  return (
    <ChakraProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />   {/* Default = Home */}
            <Route path="booking" element={<BookingPage />} />

          </Route>
        </Routes>
      </Router>
    </ChakraProvider>
  );
}


export default App;
