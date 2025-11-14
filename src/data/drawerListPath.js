import { AlarmClock, Aperture, Award, BriefcaseBusiness, Cat, CircuitBoard, Command, Headset, LayoutDashboard, Settings2, ShoppingBasket, Smile, University, Users } from "lucide-react-native";

import { CategoriesScreen } from "../features/categories";
import { CustomersScreen } from "../features/customers";
import { DashboardScreen } from "../features/dashboard";
import { GroupOrganizationsScreen } from "../features/group_organizations";
import { InventoryScreen } from "../features/inventory";
import { InvoicesScreen } from "../features/invoices";
import { OrganizationsScreen } from "../features/organizations";
import { PricingListScreen } from "../features/pricing_list";
import { ProductsScreen } from "../features/products";
import { ServiceManagementScreen } from "../features/service_management";
import { SettingsScreen } from "../features/settings";
import { SubscriptionScreen } from "../features/subscription";
import { SupportScreen } from "../features/support";
import { ServiceInvoicesScreen } from "../features/service_invoices";


export const staticDrawerList = [
    { label: "Dashboard", route: "Dashboard", icon: LayoutDashboard, component: DashboardScreen },
    { label: "Service Management", route: "Service Management", icon: Award, component: ServiceManagementScreen },
    { label: "Service Invoices", route: "Service Invoices", icon: Cat, component: ServiceInvoicesScreen },
    { label: "Organizations", route: "Organizations", icon: AlarmClock, component: OrganizationsScreen },
    { label: "Group Organizations", route: "Group Organizations", icon: University, component: GroupOrganizationsScreen },
    { label: "Pricing List", route: "Pricing List", icon: Aperture, component: PricingListScreen },
    { label: "Inventory", route: "Inventory", icon: Smile, component: InventoryScreen },
    { label: "Customers", route: "Customers", icon: Users, component: CustomersScreen },
    { label: "Products", route: "Products", icon: ShoppingBasket, component: ProductsScreen },
    { label: "Categories", route: "Categories", icon: BriefcaseBusiness, component: CategoriesScreen },
    { label: "Invoices", route: "Invoices", icon: Headset, component: InvoicesScreen },
    { label: "Support", route: "Support", icon: Command, component: SupportScreen },
    { label: "Subscription", route: "Subscription", icon: CircuitBoard, component: SubscriptionScreen },
    { label: "Settings", route: "Settings", icon: Settings2, component: SettingsScreen },
];