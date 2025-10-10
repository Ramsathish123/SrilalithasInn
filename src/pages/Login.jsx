import React, { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  FormControl,
  FormLabel,
  Select,
  VStack,
  Text,
  useColorModeValue,
  Card,
  CardBody,
  Image,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function Login({ onLoginSuccess }) {
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
    role: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    const { username, password, role } = loginData;
    if (!username || !password || !role) {
      alert("Please fill all fields.");
      return;
    }

    // ✅ Simulate successful login
    onLoginSuccess();
    navigate("/");
  };

  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bgImage="url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80')"
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
      _before={{
        content: `""`,
        position: "absolute",
        top: 0,
        left: 0,
        w: "100%",
        h: "100%",
        bg: "rgba(0, 0, 0, 0.55)",
        zIndex: 0,
      }}
    >
      <Box position="relative" zIndex={1} w="full" maxW="sm" mx="auto" p={4}>
        <Card borderRadius="2xl" shadow="2xl" bg={cardBg} backdropFilter="blur(6px)">
          <CardBody p={8}>
            <VStack spacing={6}>
              <Heading
                size="lg"
                fontWeight="600"
                bgGradient="linear(to-r, teal.500, green.400)"
                bgClip="text"
                textAlign="center"
              >
                Welcome to SriLalitha’s Inn
              </Heading>

              <FormControl>
                <FormLabel>Username</FormLabel>
                <Input
                  name="username"
                  placeholder="Enter username"
                  size="lg"
                  value={loginData.username}
                  onChange={handleChange}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Password</FormLabel>
                <Input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  size="lg"
                  value={loginData.password}
                  onChange={handleChange}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Role</FormLabel>
                <Select name="role" placeholder="Select role" size="lg" value={loginData.role} onChange={handleChange}>
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                  <option value="staff">Staff</option>
                </Select>
              </FormControl>

              <Button
                w="full"
                size="lg"
                mt={2}
                bgGradient="linear(to-r, teal.400, teal.600)"
                color="white"
                fontWeight="600"
                _hover={{
                  bgGradient: "linear(to-r, teal.500, teal.700)",
                  transform: "translateY(-2px)",
                  shadow: "lg",
                }}
                onClick={handleLogin}
              >
                Sign In
              </Button>

              <Text fontSize="sm" color="gray.500" textAlign="center">
                © {new Date().getFullYear()} SriLalitha’s Inn. All Rights Reserved.
              </Text>
            </VStack>
          </CardBody>
        </Card>
      </Box>
    </Flex>
  );
}
