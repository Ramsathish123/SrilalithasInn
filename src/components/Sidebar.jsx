import React from "react";
import {
  Box,
  VStack,
  Heading,
  Text,
  Button,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { FiHome, FiCalendar, FiUser } from "react-icons/fi"; // FiCalendar for booking

export default function Sidebar({ onClose }) {
  const bg = useColorModeValue("white", "gray.800");

  return (
    <Box w={{ base: "full", md: "260px" }} bg={bg} p="6" h="100vh">
      <Heading size="md" mb="6">
        SriLalitha's Inn
      </Heading>

      <VStack align="stretch" spacing="3">
        <Button
          as={RouterLink}
          to="/"
          variant="ghost"
          justifyContent="flex-start"
          leftIcon={<FiHome />}
        >
          Home
        </Button>

        <Button
          as={RouterLink}
          to="/booking"
          variant="ghost"
          justifyContent="flex-start"
          leftIcon={<FiCalendar />}
        >
          Booking
        </Button>

        <Button
          as={RouterLink}
          to="/profile"
          variant="ghost"
          justifyContent="flex-start"
          leftIcon={<FiUser />}
        >
          Profile
        </Button>
      </VStack>

      <Box
        mt="8"
        p="4"
        bgGradient="linear(to-br, teal.400, teal.500)"
        color="white"
        borderRadius="lg"
      >
        <Text fontWeight="bold">Upgrade to PRO</Text>
        <Text fontSize="sm" opacity={0.9}>
          Improve your development process with Horizon UI PRO.
        </Text>
      </Box>
    </Box>
  );
}
