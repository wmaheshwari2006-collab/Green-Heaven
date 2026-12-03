import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Contact } from './contact/contact';
import { ProductDetails } from './product-details/product-details';
import { About } from './about/about';
import { NaturalPlants } from './natural-plants/natural-plants';
import { ArtificialPlants } from './artificial-plants/artificial-plants';
import { PlantsCategories } from './plants-categories/plants-categories';
import { SearchPlants } from './search-plants/search-plants';
import { Checkout } from './checkout/checkout';
import { OrderSuccess } from './order-success/order-success';
import { Cart } from './cart/cart';
import { OrderHistory } from './order-history/order-history';
import { authGuard } from './auth-guard';
import { Profile } from './profile/profile';
import { AdminLogin } from './admin/admin-login/admin-login';
import { Dashboard } from './admin/dashboard/dashboard';
import { ManagePlants } from './admin/manage-plants/manage-plants';
import { ManageOrders } from './admin/manage-orders/manage-orders';
import { ManageUsers } from './admin/manage-users/manage-users';
import { ManageCategories } from './admin/manage-categories/manage-categories';
import { ReportsComponent } from './admin/reports/reports';
import { FeedbackComponent } from './admin/feedback/feedback';
import { UserDashboard } from './user/dashboard/dashboard';
import { Wishlist } from './user/wishlist/wishlist';
import { AdminContactsComponent, } from './admin/contacts/contacts';





export const routes: Routes = [
    { path: '', component: Home },
    { path: 'home', component: Home },
    { path: 'about', component: About },
    { path: 'natural-plants', component: NaturalPlants },
    { path: 'artificial-plants', component: ArtificialPlants },
    { path: 'plants-categories', component: PlantsCategories },
    { path: 'search-plants', component: SearchPlants },
    { path: 'login', component: Login },
    { path: 'signup', component: Signup },
    { path: 'contact', component: Contact },
    { path: 'product-details', component: ProductDetails },
    { path: 'checkout', component: Checkout, canActivate: [authGuard] },
    { path: 'order-success', component: OrderSuccess },
    { path: 'cart', component: Cart, canActivate: [authGuard] },
    { path: 'wishlist', loadComponent: () => import('./user/wishlist/wishlist').then(m => m.Wishlist) }, { path: 'order-history', component: OrderHistory, canActivate: [authGuard] },
    { path: 'profile', component: Profile, canActivate: [authGuard] },
    { path: 'admin-login', component: AdminLogin },
    { path: 'admin/dashboard', component: Dashboard },
    { path: 'admin/manage-plants', component: ManagePlants },
    { path: 'admin/orders', component: ManageOrders },
    { path: 'admin/users', component: ManageUsers },
    { path: 'admin/categories', component: ManageCategories },
    { path: 'admin/reports', component: ReportsComponent },
    { path: 'admin/feedback', component: FeedbackComponent },
    { path: 'user-dashboard', component: UserDashboard },
    { path: 'admin/contacts', component: AdminContactsComponent },
    { path: '**', redirectTo: '' }
];