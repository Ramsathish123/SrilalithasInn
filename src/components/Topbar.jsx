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
import { HiMenuAlt3 } from "react-icons/hi";  // ✅ modern hamburger menu
// import { RxHamburgerMenu } from "react-icons/rx"; // alternative option
import Sidebar from "./Sidebar";

export default function Topbar() {
  const { colorMode, toggleColorMode } = useColorMode();
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleLogout = () => {
    console.log("User logged out");
    // localStorage.removeItem("token");
    // window.location.href = "/login";
  };

  return (
    <>
      <Flex justify="space-between" align="center" mb="6">
        {/* Modern Hamburger Menu */}
        <IconButton
          display={{ base: "block", md: "none" }}
          icon={<HiMenuAlt3 size="24" />}  // ✅ updated icon
          aria-label="menu"
          onClick={onOpen}
          variant="ghost"
        />

        {/* Search Input */}
        <Input
          placeholder="Search..."
          maxW="400px"
          bg="white"
          display={{ base: "none", md: "block" }}
        />

        <HStack spacing="3">
          <IconButton icon={<FiSearch />} aria-label="search" />

          <Button
            onClick={toggleColorMode}
            leftIcon={colorMode === "light" ? <FiMoon /> : <FiSun />}
          >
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
