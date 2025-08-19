import { VStack, Link, HStack, Icon, Text, useColorModeValue } from "@chakra-ui/react";
import { FiList, FiPieChart } from "react-icons/fi";

type ItemKey = "subs" | "stats";

const NAV: Array<{ key: ItemKey; label: string; href: string; icon: any }> = [
  { key: "subs",  label: "Подписки",  href: "/subs",  icon: FiList },
  { key: "stats", label: "Статистика", href: "/stats", icon: FiPieChart },
];

export function NavMenu({ activeKey = "subs" }: { activeKey?: ItemKey }) {
  const hoverBg   = useColorModeValue("gray.100", "gray.700");
  const iconColor = useColorModeValue("gray.500", "gray.400");

  return (
    <VStack align="stretch" spacing={1} p={5}>
      {NAV.map((i) => {
        const active = i.key === activeKey;
        return (
          <Link
            key={i.key}
            href={i.href}
            px={3}
            py={2}
            rounded="md"
            display="block"
            bg={active ? hoverBg : "transparent"}
            fontWeight={active ? "semibold" : "normal"}
            _hover={{ bg: hoverBg }}
            aria-current={active ? "page" : undefined}
          >
            <HStack spacing={3}>
              <Icon as={i.icon} boxSize={4} color={active ? "black" : iconColor} />
              <Text textStyle="h3">{i.label}</Text>
            </HStack>
          </Link>
        );
      })}
    </VStack>
  );
}
