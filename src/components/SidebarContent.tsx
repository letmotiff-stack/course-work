//src/components/SidebarContent.tsx
import {
  Box, Flex, VStack, HStack, Link, Text, useColorModeValue,
  Avatar, Spacer, IconButton, Menu, MenuButton, MenuList, MenuItem
} from "@chakra-ui/react";
import { FiMoreVertical, FiLogOut, FiList, FiPieChart } from "react-icons/fi";
import {NavMenu} from './IconList.tsx'


 
export default function SidebarContent() {
  const bg = useColorModeValue("white", "gray.800");
  const border = useColorModeValue("gray.200", "gray.700");
  const hover = useColorModeValue("gray.100", "gray.700");



  return (
    <Flex
      direction="column"
      h="100vh"
      bg={bg}
      borderRightWidth="1px"
      borderColor={border}

    >
      {/* Логотип */}
      <Flex  align="center" gap={3} p={5} w="full" borderBottomWidth="1px" borderColor={border} >
        <Avatar size="lg" name="Трекер подписок и платежей" bg="black" color="white"/>
        <Flex direction="column">
          <Text as="h2" textStyle="h2">Трекер подписок и платежей</Text>
          <Text textStyle="caption-2" color="gray.500">
            посчитать всё, что скрыто
          </Text>
        </Flex>
      </Flex>

      {/* Навигация */}
      <NavMenu activeKey="subs" />
    
      <Spacer />

      {/* Нижний блок с юзером */}
      <Flex
        align="center"
        justify="space-between"
        rounded="md"
        p={5}
        w="full" borderTopWidth="1px" borderColor={border}
      >
        <Flex align="center" gap={3} >
          <Avatar size="lg" name="Никита Шидловский" bg="black" color="white"/>
          <Box>
            <Text as="h2" textStyle="h2">
              Никита Шидловский
            </Text>
            <Text textStyle="caption-2" color="gray.500">
              nikita.shidlovskii@yandex.ru
            </Text>
          </Box>
        </Flex>

        <Menu>
          <MenuButton
            as={IconButton}
            aria-label="Опции"
            icon={<FiMoreVertical />}
            variant="ghost"
            size="sm"
          />
          <MenuList>
            <MenuItem icon={<FiLogOut />}>Выйти</MenuItem>
          </MenuList>
        </Menu>
      </Flex>
    </Flex>
  );
}
