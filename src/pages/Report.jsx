import React, { useState } from "react";
import {
  Box,
  Heading,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Avatar,
  Badge,
  VStack,
  HStack,
  useColorModeValue,
  Card,
  CardBody,
  SimpleGrid,
  Input,
  Button,
} from "@chakra-ui/react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ReportPage = () => {
  const cardBg = useColorModeValue("white", "gray.800");

  const payments = [
    { id: "#001", customer: "Ravi Kumar", mobile: "9876543210", service: "Room Cleaning", amount: 1200, date: new Date("2025-10-01"), status: "Paid", color: "green" },
    { id: "#002", customer: "Priya Sharma", mobile: "8765432109", service: "Plumbing", amount: 1500, date: new Date("2025-10-03"), status: "Pending", color: "yellow" },
    { id: "#003", customer: "Sathish G", mobile: "7654321098", service: "Electrician", amount: 800, date: new Date("2025-10-05"), status: "Cancelled", color: "red" },
    { id: "#004", customer: "Bob Williams", mobile: "6543210987", service: "Painting", amount: 2000, date: new Date("2025-10-07"), status: "Paid", color: "green" },
    { id: "#005", customer: "Charlie Brown", mobile: "5432109876", service: "Gardening", amount: 500, date: new Date("2025-10-08"), status: "Pending", color: "yellow" },
  ];

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [filteredPayments, setFilteredPayments] = useState(payments);

  const handleSearch = () => {
    const filtered = payments.filter((p) => {
      if (fromDate && p.date < fromDate) return false;
      if (toDate && p.date > toDate) return false;
      return true;
    });
    setFilteredPayments(filtered);
  };

  return (
    <Box p={6}>
      {/* Header */}
      <VStack align="start" spacing={2} mb={6}>
        <Heading fontSize={{ base: "xl", md: "2xl" }} fontWeight="600" color="purple.700">
          Booking Report
        </Heading>
        <Text color="gray.500" fontSize={{ base: "sm", md: "md" }}>Overview of customer payments</Text>
        <Text color="gray.400" fontSize="sm">
          {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "2-digit", month: "short", year: "numeric" })}
        </Text>
      </VStack>

      {/* Date Pickers */}
      <HStack mb={4} spacing={4}>
        <Box>
          <Text mb={1} fontSize="sm" color="gray.600">From</Text>
          <DatePicker
            selected={fromDate}
            onChange={(date) => setFromDate(date)}
            placeholderText="Select from date"
            customInput={<Input size="md" />}
          />
        </Box>
        <Box>
          <Text mb={1} fontSize="sm" color="gray.600">To</Text>
          <DatePicker
            selected={toDate}
            onChange={(date) => setToDate(date)}
            placeholderText="Select to date"
            customInput={<Input size="md" />}
          />
        </Box>
        <Button mt={6} bgGradient="linear(to-r, purple.400, purple.600)" color="white" _hover={{ bgGradient: "linear(to-r, purple.500, purple.700)" }} onClick={handleSearch}>
          Search
        </Button>
      </HStack>

      {/* Desktop Table */}
      <Box display={{ base: "none", md: "block" }} bg={cardBg} borderRadius="2xl" boxShadow="xl" p={6}>
        <Table variant="simple" size="md">
          <Thead>
            <Tr bgGradient="linear(to-r, purple.600, purple.500)">
              <Th color="white" fontSize="md" fontWeight="600">Customer</Th>
              <Th color="white" fontSize="md" fontWeight="600">Mobile Number</Th>
              <Th color="white" fontSize="md" fontWeight="600">Service</Th>
              <Th color="white" fontSize="md" fontWeight="600">Amount</Th>
              <Th color="white" fontSize="md" fontWeight="600">Date</Th>
              <Th color="white" fontSize="md" fontWeight="600">Status</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredPayments.map((p, idx) => (
              <Tr
                key={p.id}
                bg={idx % 2 === 0 ? "white" : "purple.50"}
                _hover={{ bg: "purple.100", transform: "translateY(-1px)", boxShadow: "md", transition: "all 0.2s" }}
              >
                <Td>
                  <HStack spacing={3}>
                    <Avatar name={p.customer} size="sm" />
                    <VStack align="start" spacing={0}>
                      <Text fontWeight="600">{p.customer}</Text>
                      <Text fontSize="xs" color="gray.500">{p.id}</Text>
                    </VStack>
                  </HStack>
                </Td>
                <Td>{p.mobile}</Td>
                <Td>{p.service}</Td>
                <Td fontWeight="600">₹{p.amount}</Td>
                <Td>
                  <Badge colorScheme="blue" px={2} py={1} borderRadius="md">{p.date.toLocaleDateString()}</Badge>
                </Td>
                <Td>
                  <Badge colorScheme={p.color} px={2} py={1} borderRadius="md">{p.status}</Badge>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      {/* Mobile / Tablet Cards */}
      <SimpleGrid columns={{ base: 1 }} spacing={4} display={{ base: "grid", md: "none" }} mt={2}>
        {filteredPayments.map((p) => (
          <Card key={p.id} bg={cardBg} shadow="md" borderRadius="xl">
            <CardBody>
              <VStack align="start" spacing={3}>
                <HStack justify="space-between" w="full">
                  <HStack spacing={3}>
                    <Avatar name={p.customer} size="sm" />
                    <VStack align="start" spacing={0}>
                      <Text fontWeight="600">{p.customer}</Text>
                      <Text fontSize="xs" color="gray.500">{p.id}</Text>
                    </VStack>
                  </HStack>
                  <Badge colorScheme={p.color} fontSize="0.7em" px={2} py={1} borderRadius="md">{p.status}</Badge>
                </HStack>
                <Text fontSize="sm">Mobile: {p.mobile}</Text>
                <Text fontSize="sm">Service: {p.service}</Text>
                <Text fontSize="sm">Amount: ₹{p.amount}</Text>
                <Badge colorScheme="purple" mt={1}>{p.date.toLocaleDateString()}</Badge>
              </VStack>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default ReportPage;
