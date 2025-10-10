import React from "react";
import {
  Flex,
  Input,
  IconButton,
  HStack,
  Avatar,
  useColorMode,
  Button,
  useDisclosure,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from "@chakra-ui/react";
import { FiSearch, FiMoon, FiSun } from "react-icons/fi";
import { HiMenuAlt3 } from "react-icons/hi"; // modern hamburger menu
import { useNavigate } from "react-router-dom"; // ✅ for navigation
import Sidebar from "./Sidebar";

export default function Topbar({ onLogout }) {
  const { colorMode, toggleColorMode } = useColorMode();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const navigate = useNavigate(); // ✅ Hook for navigation

  const handleLogout = () => {
    // ✅ Clear localStorage and reset auth
    localStorage.clear();

    // ✅ Inform parent (App.jsx) to update state
    if (onLogout) onLogout();

    // ✅ Redirect to login
    navigate("/login");
  };

  return (
    <>
      <Flex justify="space-between" align="center" mb="6">
        {/* Hamburger Menu for mobile */}
        <IconButton
          display={{ base: "block", md: "none" }}
          icon={<HiMenuAlt3 size="24" />}
          aria-label="menu"
          onClick={onOpen}
          variant="ghost"
        />

        {/* Search Bar (hidden on mobile) */}
        <Input placeholder="Search..." maxW="400px" bg="white" display={{ base: "none", md: "block" }} />

        <HStack spacing="3">
          <IconButton icon={<FiSearch />} aria-label="search" />

          <Button onClick={toggleColorMode} leftIcon={colorMode === "light" ? <FiMoon /> : <FiSun />}>
            Theme
          </Button>

          {/* Avatar Dropdown */}
          <Menu>
            <MenuButton>
              <Avatar name="AP" size="sm" cursor="pointer" />
            </MenuButton>
            <MenuList>
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </MenuList>
          </Menu>
        </HStack>
      </Flex>

      {/* Sidebar Drawer */}
      <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <Sidebar onClose={onClose} />
        </DrawerContent>
      </Drawer>
    </>
  );
}
