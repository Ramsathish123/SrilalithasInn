import React from "react";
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
} from "@chakra-ui/react";
import { LuHotel, LuBuilding2 } from "react-icons/lu";
import { MdOutlineMeetingRoom } from "react-icons/md";

const BookingSummary = () => {
  const bookings = [
    { id: "#001", name: "Ravi Kumar", room: "Room 3", checkIn: "2025-10-10", checkOut: "2025-10-12", status: "Paid", color: "green", icon: LuHotel },
    { id: "#002", name: "Priya Sharma", room: "Conference Hall", checkIn: "2025-10-10", checkOut: "2025-10-10", status: "Pending", color: "yellow", icon: MdOutlineMeetingRoom },
    { id: "#003", name: "Sathish G", room: "Service Apartment", checkIn: "2025-10-09", checkOut: "2025-10-11", status: "Cancelled", color: "red", icon: LuBuilding2 },
  ];

  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <Box>
      <VStack align="start" spacing={2} mb={6}>
        <Heading fontSize={{ base: "xl", md: "2xl" }} fontWeight="600" color="purple.700">
          Today’s Bookings
        </Heading>
        <Text color="gray.500" fontSize={{ base: "sm", md: "md" }}>
          Overview of all rooms and halls booked today
        </Text>
        <Text color="gray.400" fontSize="sm">
          {new Date().toLocaleDateString("en-GB", {
            weekday: "long",
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </Text>
      </VStack>

      {/* Desktop Table */}
      <Box display={{ base: "none", md: "block" }} bg={cardBg} borderRadius="2xl" boxShadow="xl" p={6}>
        <Table variant="simple" size="md">
          <Thead>
            <Tr bgGradient="linear(to-r, purple.600, purple.500)">
              <Th color="white" fontSize="md" fontWeight="600">Customer</Th>
              <Th color="white" fontSize="md" fontWeight="600">Room / Hall / Apartment</Th>
              <Th color="white" fontSize="md" fontWeight="600">Check-In</Th>
              <Th color="white" fontSize="md" fontWeight="600">Check-Out</Th>
              <Th color="white" fontSize="md" fontWeight="600">Payment Status</Th>
            </Tr>
          </Thead>
          <Tbody>
            {bookings.map((b, idx) => (
              <Tr
                key={b.id}
                bg={idx % 2 === 0 ? "white" : "purple.50"}
                _hover={{ bg: "purple.100", transform: "translateY(-1px)", boxShadow: "md", transition: "all 0.2s" }}
              >
                <Td>
                  <HStack spacing={3}>
                    <Avatar name={b.name} size="sm" />
                    <VStack align="start" spacing={0}>
                      <Text fontWeight="600">{b.name}</Text>
                      <Text fontSize="xs" color="gray.500">{b.id}</Text>
                    </VStack>
                  </HStack>
                </Td>
                <Td>
                  <HStack spacing={2}>
                    <Box as={b.icon} color="teal.500" boxSize={5} />
                    <Text>{b.room}</Text>
                  </HStack>
                </Td>
                <Td>
                  <Badge colorScheme="teal" px={2} py={1} borderRadius="md">{b.checkIn}</Badge>
                </Td>
                <Td>
                  <Badge colorScheme="blue" px={2} py={1} borderRadius="md">{b.checkOut}</Badge>
                </Td>
                <Td>
                  <Badge colorScheme={b.color} px={2} py={1} borderRadius="md">{b.status}</Badge>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      {/* Mobile / Tablet Cards */}
      <SimpleGrid columns={{ base: 1 }} spacing={4} display={{ base: "grid", md: "none" }} mt={2}>
        {bookings.map((b) => (
          <Card key={b.id} bg={cardBg} shadow="md" borderRadius="xl" transition="0.3s" _hover={{ transform: "translateY(-3px)", shadow: "lg" }}>
            <CardBody>
              <VStack align="start" spacing={3}>
                {/* Header */}
                <HStack justify="space-between" w="full">
                  <HStack spacing={3}>
                    <Avatar name={b.name} size="sm" />
                    <VStack align="start" spacing={0}>
                      <Text fontWeight="600">{b.name}</Text>
                      <Text fontSize="xs" color="gray.500">{b.id}</Text>
                    </VStack>
                  </HStack>
                  <Badge colorScheme={b.color} fontSize="0.7em" px={2} py={1} borderRadius="md">{b.status}</Badge>
                </HStack>

                {/* Room Info */}
                <HStack spacing={2}>
                  <Box as={b.icon} color="teal.500" boxSize={4} />
                  <Text fontWeight="500" fontSize="sm">{b.room}</Text>
                </HStack>

                {/* Check-in/out */}
                <HStack spacing={6} mt={1}>
                  <VStack align="start" spacing={0}>
                    <Text fontSize="xs" color="gray.500">Check-In</Text>
                    <Badge colorScheme="teal" fontSize="0.7em" px={2}>{b.checkIn}</Badge>
                  </VStack>
                  <VStack align="start" spacing={0}>
                    <Text fontSize="xs" color="gray.500">Check-Out</Text>
                    <Badge colorScheme="blue" fontSize="0.7em" px={2}>{b.checkOut}</Badge>
                  </VStack>
                </HStack>
              </VStack>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default BookingSummary;
