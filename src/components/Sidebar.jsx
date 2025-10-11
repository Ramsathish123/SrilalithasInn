import React from "react";
import { Box, VStack, Heading, Button, useColorModeValue } from "@chakra-ui/react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { FiHome, FiCalendar, FiUser, FiFileText } from "react-icons/fi";

export default function Sidebar({ onClose }) {
  const bg = useColorModeValue("white", "gray.800");
  const hoverBg = useColorModeValue("purple.100", "purple.700");
  const location = useLocation();

  const links = [
    { name: "Home", path: "/", icon: <FiHome /> },
    { name: "Booking", path: "/booking", icon: <FiCalendar /> },
    { name: "Summary", path: "/summary", icon: <FiUser /> },
    { name: "Report", path: "/report", icon: <FiFileText /> },
    { name: "Expense", path: "/expense", icon: <FiCalendar /> },
  ];

  return (
    <Box
      w={{ base: "full", md: "260px" }}
      bg={bg}
      p="6"
      minH="150vh" // dynamically fits page height
      boxShadow="xl"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
    >
      <Box>
        <Heading size="md" mb="6" color="purple.700">
          SriLalitha's Inn
        </Heading>

        <VStack align="stretch" spacing="3" overflowY="auto">
          {links.map((link) => (
            <Button
              key={link.name}
              as={RouterLink}
              to={link.path}
              variant={location.pathname === link.path ? "solid" : "ghost"}
              bg={location.pathname === link.path ? "purple.600" : "transparent"}
              color={location.pathname === link.path ? "white" : "purple.700"}
              justifyContent="flex-start"
              leftIcon={link.icon}
              _hover={{
                bg: location.pathname === link.path ? "purple.700" : hoverBg,
                color: location.pathname === link.path ? "white" : "purple.800",
              }}
              borderRadius="lg"
            >
              {link.name}
            </Button>
          ))}
        </VStack>
      </Box>

      {/* Optional Footer */}
      {/* <Box
        mt="8"
        p="4"
        bgGradient="linear(to-br, purple.400, purple.500)"
        color="white"
        borderRadius="lg"
      >
        Footer content here
      </Box> */}
    </Box>
  );
}
