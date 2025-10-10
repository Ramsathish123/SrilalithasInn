import React, { useState } from "react";
import {
  Box,
  Heading,
  SimpleGrid,
  Text,
  Button,
  Input,
  VStack,
  HStack,
  useColorModeValue,
  Flex,
  Icon,
  Card,
  CardBody,
  InputGroup,
  InputRightElement,
  IconButton,
  Textarea,
} from "@chakra-ui/react";
import { LuHotel, LuBuilding2 } from "react-icons/lu"; // line-style hotel & apartment
import { MdOutlineMeetingRoom } from "react-icons/md"; // line-style hall
import { CalendarIcon } from "@chakra-ui/icons"; // for date picker icon
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../datepicker-theme.css";

export default function BookingPage() {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [selected, setSelected] = useState([]);
  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
    aadhar: "",
    address: "",
  });

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleBooking = () => {
    if (
      !fromDate ||
      !toDate ||
      !customer.name ||
      !customer.mobile ||
      !customer.aadhar ||
      !customer.address ||
      selected.length === 0
    ) {
      alert("Please fill all fields and select at least one option.");
      return;
    }

    console.log("Booking Data:", { fromDate, toDate, customer, selected });
    alert("Booking confirmed!");
  };

  // Elegant hotel options
  const assets = [
    ...Array.from({ length: 10 }, (_, i) => ({
      id: `room${i + 1}`,
      label: `Room ${i + 1}`,
      icon: LuHotel,
      color: "teal.500",
      gradient: "linear(to-br, teal.400, teal.600)",
    })),
    {
      id: "hall",
      label: "Conference Hall",
      icon: MdOutlineMeetingRoom,
      color: "purple.500",
      gradient: "linear(to-br, purple.400, pink.500)",
    },
    {
      id: "apartment",
      label: "Service Apartment",
      icon: LuBuilding2,
      color: "orange.500",
      gradient: "linear(to-br, orange.400, red.500)",
    },
  ];

  const cardBg = useColorModeValue("white", "gray.700");

  return (
    <Box>
      <Heading size="lg" mb="6" color="brand.600">
        Booking
      </Heading>

      <Flex gap="6" direction={{ base: "column", lg: "row" }}>
        {/* Left: Customer Info */}
        <Card flex="1" shadow="xl" borderRadius="2xl">
          <CardBody>
            <VStack align="stretch" spacing="5">
              <HStack spacing="4">
                <Box flex="1">
                  <Text fontWeight="bold">From Date</Text>
                  <InputGroup>
                    <DatePicker
                      selected={fromDate}
                      onChange={(date) => setFromDate(date)}
                      selectsStart
                      startDate={fromDate}
                      endDate={toDate}
                      minDate={new Date()}
                      placeholderText="Select check-in"
                      customInput={<Input />}
                      popperClassName="custom-datepicker"
                    />
                    <InputRightElement>
                      <IconButton
                        icon={<CalendarIcon />}
                        aria-label="Pick date"
                        variant="ghost"
                        size="sm"
                      />
                    </InputRightElement>
                  </InputGroup>
                </Box>

                <Box flex="1">
                  <Text fontWeight="bold">To Date</Text>
                  <InputGroup>
                    <DatePicker
                      selected={toDate}
                      onChange={(date) => setToDate(date)}
                      selectsEnd
                      startDate={fromDate}
                      endDate={toDate}
                      minDate={fromDate || new Date()}
                      placeholderText="Select check-out"
                      customInput={<Input />}
                      popperClassName="custom-datepicker"
                    />
                    <InputRightElement>
                      <IconButton
                        icon={<CalendarIcon />}
                        aria-label="Pick date"
                        variant="ghost"
                        size="sm"
                      />
                    </InputRightElement>
                  </InputGroup>
                </Box>
              </HStack>

              <Box>
                <Text fontWeight="bold">Customer Name</Text>
                <Input
                  size="lg"
                  placeholder="Enter name"
                  value={customer.name}
                  onChange={(e) =>
                    setCustomer({ ...customer, name: e.target.value })
                  }
                />
              </Box>

              <Box>
                <Text fontWeight="bold">Mobile Number</Text>
                <Input
                  size="lg"
                  placeholder="Enter mobile"
                  value={customer.mobile}
                  onChange={(e) =>
                    setCustomer({ ...customer, mobile: e.target.value })
                  }
                />
              </Box>

              <Box>
                <Text fontWeight="bold">Aadhaar Number</Text>
                <Input
                  size="lg"
                  placeholder="Enter Aadhaar No"
                  value={customer.aadhar}
                  onChange={(e) =>
                    setCustomer({ ...customer, aadhar: e.target.value })
                  }
                />
              </Box>

              {/* ✅ New Address Field */}
              <Box>
                <Text fontWeight="bold">Address</Text>
                <Textarea
                  size="lg"
                  placeholder="Enter full address"
                  value={customer.address}
                  onChange={(e) =>
                    setCustomer({ ...customer, address: e.target.value })
                  }
                  rows={3}
                  borderRadius="lg"
                />
              </Box>
            </VStack>
          </CardBody>
        </Card>

        {/* Right: Room/Hall/Apartment */}
        <Card flex="1" shadow="xl" borderRadius="2xl">
          <CardBody>
            {/* <Heading size="md" mb="4" color="brand.500">
              Select Rooms / Hall / Apartment
            </Heading> */}

            <SimpleGrid columns={{ base: 2, sm: 3 }} spacing="4">
              {assets.map((asset) => (
                <Box
                  key={asset.id}
                  bgGradient={
                    selected.includes(asset.id)
                      ? asset.gradient
                      : "linear(to-br, gray.50, gray.100)"
                  }
                  color={selected.includes(asset.id) ? "white" : asset.color}
                  p="4"
                  textAlign="center"
                  rounded="lg"
                  shadow={selected.includes(asset.id) ? "xl" : "sm"}
                  border={
                    selected.includes(asset.id)
                      ? "2px solid gold"
                      : "1px solid #e2e8f0"
                  }
                  cursor="pointer"
                  onClick={() => toggleSelect(asset.id)}
                  transition="0.3s"
                  _hover={{
                    transform: "scale(1.05)",
                    shadow: "lg",
                    borderColor: asset.color,
                  }}
                >
                  <Icon
                    as={asset.icon}
                    boxSize={8}
                    mb="1"
                    color={selected.includes(asset.id) ? "white" : asset.color}
                  />
                  <Text
                    fontSize="sm"
                    fontWeight="600"
                    color={selected.includes(asset.id) ? "white" : "gray.700"}
                  >
                    {asset.label}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          </CardBody>
        </Card>
      </Flex>

      {/* Confirm Button */}
      <Box mt="6">
        <Button
          bgGradient="linear(to-r, teal.400, teal.600)"
          color="white"
          size="lg"
          _hover={{ bgGradient: "linear(to-r, teal.500, teal.700)" }}
          onClick={handleBooking}
        >
          Confirm Booking
        </Button>
      </Box>
    </Box>
  );
}
