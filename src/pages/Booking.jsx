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
} from "@chakra-ui/react";
import { FaBed, FaBuilding, FaUsers } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function BookingPage() {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [selected, setSelected] = useState([]);
  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
    aadhar: "",
  });

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleBooking = () => {
    if (!fromDate || !toDate || !customer.name || !customer.mobile || !customer.aadhar || selected.length === 0) {
      alert("Please fill all fields and select at least one room/hall/apartment.");
      return;
    }
    console.log("Booking Data:", {
      fromDate,
      toDate,
      customer,
      selected,
    });
    alert("Booking confirmed!");
  };

  // 10 Rooms + 1 Hall + 1 Apartment
  const assets = [
    ...Array.from({ length: 10 }, (_, i) => ({
      id: `room${i + 1}`,
      label: `Room ${i + 1}`,
      icon: FaBed,
    })),
    { id: "hall", label: "Conference Hall", icon: FaUsers },
    { id: "apartment", label: "Service Apartment", icon: FaBuilding },
  ];

  const cardBg = useColorModeValue("white", "gray.700");

  return (
    <Box>
      <Heading size="lg" mb="6">
        Booking
      </Heading>

      <Flex gap="6" direction={{ base: "column", lg: "row" }}>
        {/* Left: Customer Info + Dates */}
        <Card flex="1" shadow="lg" borderRadius="2xl">
          <CardBody>
            <VStack align="stretch" spacing="5">
              <HStack spacing="4">
                <Box flex="1">
                  <Text fontWeight="bold" mb="1">
                    From Date
                  </Text>
                  <DatePicker
                    selected={fromDate}
                    onChange={(date) => setFromDate(date)}
                    selectsStart
                    startDate={fromDate}
                    endDate={toDate}
                    minDate={new Date()}
                    placeholderText="Select check-in"
                    className="date-picker"
                  />
                </Box>
                <Box flex="1">
                  <Text fontWeight="bold" mb="1">
                    To Date
                  </Text>
                  <DatePicker
                    selected={toDate}
                    onChange={(date) => setToDate(date)}
                    selectsEnd
                    startDate={fromDate}
                    endDate={toDate}
                    minDate={fromDate || new Date()}
                    placeholderText="Select check-out"
                    className="date-picker"
                  />
                </Box>
              </HStack>

              <Box>
                <Text fontWeight="bold" mb="1">
                  Customer Name
                </Text>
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
                <Text fontWeight="bold" mb="1">
                  Mobile Number
                </Text>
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
                <Text fontWeight="bold" mb="1">
                  Aadhaar Number
                </Text>
                <Input
                  size="lg"
                  placeholder="Enter Aadhaar No"
                  value={customer.aadhar}
                  onChange={(e) =>
                    setCustomer({ ...customer, aadhar: e.target.value })
                  }
                />
              </Box>
            </VStack>
          </CardBody>
        </Card>

        {/* Right: Room Selection */}
        <Card flex="1" shadow="lg" borderRadius="2xl">
          <CardBody>
            <Heading size="md" mb="4">
              Select Rooms / Hall / Apartment
            </Heading>
            <SimpleGrid columns={{ base: 2, sm: 3 }} spacing="4">
              {assets.map((asset) => (
                <Box
                  key={asset.id}
                  bg={selected.includes(asset.id) ? "teal.500" : cardBg}
                  color={selected.includes(asset.id) ? "white" : "black"}
                  p="4"
                  textAlign="center"
                  rounded="lg"
                  shadow="sm"
                  cursor="pointer"
                  onClick={() => toggleSelect(asset.id)}
                  transition="0.3s"
                  _hover={{ transform: "scale(1.05)", shadow: "lg" }}
                >
                  <Icon as={asset.icon} boxSize={6} mb="2" />
                  <Text fontSize="sm" fontWeight="semibold">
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
        <Button colorScheme="teal" size="lg" onClick={handleBooking}>
          Confirm Booking
        </Button>
      </Box>
    </Box>
  );
}
