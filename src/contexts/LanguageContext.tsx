import React, { createContext, useContext, useState } from "react";

export type Language = "en" | "es" | "fr" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    dashboard: "Dashboard",
    "dashboard.overview": "Overview",
    "dashboard.revenue": "Total Revenue",
    "dashboard.orders": "Total Orders",
    "dashboard.customers": "Total Customers",
    "dashboard.products": "Total Products",
    products: "Products",
    "products.add": "Add Product",
    "products.edit": "Edit Product",
    "products.delete": "Delete Product",
    "products.name": "Product Name",
    "products.price": "Price",
    "products.stock": "Stock",
    "products.category": "Category",
    orders: "Orders",
    "orders.id": "Order ID",
    "orders.customer": "Customer",
    "orders.total": "Total",
    "orders.status": "Status",
    "orders.date": "Date",
    customers: "Customers",
    "customers.name": "Name",
    "customers.email": "Email",
    "customers.phone": "Phone",
    "customers.joined": "Joined",
    blog: "Blog",
    "blog.posts": "Blog Posts",
    "blog.add": "Add Post",
    "blog.title": "Title",
    "blog.author": "Author",
    "blog.published": "Published",
    settings: "Settings",
    "settings.theme": "Theme",
    "settings.language": "Language",
    "settings.profile": "Profile",
    "settings.account": "Account",
    light: "Light",
    dark: "Dark",
    logout: "Logout",
    profile: "Profile",
    search: "Search",
    actions: "Actions",
    edit: "Edit",
    delete: "Delete",
    save: "Save",
    cancel: "Cancel",
    add: "Add",
    back: "Back",
    loading: "Loading...",
    nodata: "No data available",
  },
  es: {
    dashboard: "Panel de Control",
    "dashboard.overview": "Resumen",
    "dashboard.revenue": "Ingresos Totales",
    "dashboard.orders": "Pedidos Totales",
    "dashboard.customers": "Clientes Totales",
    "dashboard.products": "Productos Totales",
    products: "Productos",
    "products.add": "Agregar Producto",
    "products.edit": "Editar Producto",
    "products.delete": "Eliminar Producto",
    "products.name": "Nombre del Producto",
    "products.price": "Precio",
    "products.stock": "Stock",
    "products.category": "Categoría",
    orders: "Pedidos",
    "orders.id": "ID del Pedido",
    "orders.customer": "Cliente",
    "orders.total": "Total",
    "orders.status": "Estado",
    "orders.date": "Fecha",
    customers: "Clientes",
    "customers.name": "Nombre",
    "customers.email": "Email",
    "customers.phone": "Teléfono",
    "customers.joined": "Se Unió",
    blog: "Blog",
    "blog.posts": "Publicaciones del Blog",
    "blog.add": "Agregar Publicación",
    "blog.title": "Título",
    "blog.author": "Autor",
    "blog.published": "Publicado",
    settings: "Configuración",
    "settings.theme": "Tema",
    "settings.language": "Idioma",
    "settings.profile": "Perfil",
    "settings.account": "Cuenta",
    light: "Claro",
    dark: "Oscuro",
    logout: "Cerrar Sesión",
    profile: "Perfil",
    search: "Buscar",
    actions: "Acciones",
    edit: "Editar",
    delete: "Eliminar",
    save: "Guardar",
    cancel: "Cancelar",
    add: "Agregar",
    back: "Atrás",
    loading: "Cargando...",
    nodata: "Sin datos disponibles",
  },
  fr: {
    dashboard: "Tableau de Bord",
    "dashboard.overview": "Aperçu",
    "dashboard.revenue": "Revenu Total",
    "dashboard.orders": "Commandes Totales",
    "dashboard.customers": "Clients Totaux",
    "dashboard.products": "Produits Totaux",
    products: "Produits",
    "products.add": "Ajouter un Produit",
    "products.edit": "Modifier un Produit",
    "products.delete": "Supprimer un Produit",
    "products.name": "Nom du Produit",
    "products.price": "Prix",
    "products.stock": "Stock",
    "products.category": "Catégorie",
    orders: "Commandes",
    "orders.id": "ID de Commande",
    "orders.customer": "Client",
    "orders.total": "Total",
    "orders.status": "Statut",
    "orders.date": "Date",
    customers: "Clients",
    "customers.name": "Nom",
    "customers.email": "Email",
    "customers.phone": "Téléphone",
    "customers.joined": "Inscrit",
    blog: "Blog",
    "blog.posts": "Articles de Blog",
    "blog.add": "Ajouter un Article",
    "blog.title": "Titre",
    "blog.author": "Auteur",
    "blog.published": "Publié",
    settings: "Paramètres",
    "settings.theme": "Thème",
    "settings.language": "Langue",
    "settings.profile": "Profil",
    "settings.account": "Compte",
    light: "Clair",
    dark: "Sombre",
    logout: "Déconnexion",
    profile: "Profil",
    search: "Rechercher",
    actions: "Actions",
    edit: "Modifier",
    delete: "Supprimer",
    save: "Enregistrer",
    cancel: "Annuler",
    add: "Ajouter",
    back: "Retour",
    loading: "Chargement...",
    nodata: "Pas de données disponibles",
  },
  ar: {
    dashboard: "لوحة التحكم",
    "dashboard.overview": "نظرة عامة",
    "dashboard.revenue": "إجمالي الإيرادات",
    "dashboard.orders": "إجمالي الطلبات",
    "dashboard.customers": "إجمالي العملاء",
    "dashboard.products": "إجمالي المنتجات",
    products: "المنتجات",
    "products.add": "إضافة منتج",
    "products.edit": "تعديل المنتج",
    "products.delete": "حذف المنتج",
    "products.name": "اسم المنتج",
    "products.price": "السعر",
    "products.stock": "المخزون",
    "products.category": "الفئة",
    orders: "الطلبات",
    "orders.id": "معرف الطلب",
    "orders.customer": "العميل",
    "orders.total": "المجموع",
    "orders.status": "الحالة",
    "orders.date": "التاريخ",
    customers: "العملاء",
    "customers.name": "الاسم",
    "customers.email": "البريد الإلكتروني",
    "customers.phone": "الهاتف",
    "customers.joined": "انضم في",
    blog: "المدونة",
    "blog.posts": "منشورات المدونة",
    "blog.add": "إضافة منشور",
    "blog.title": "العنوان",
    "blog.author": "المؤلف",
    "blog.published": "منشور",
    settings: "الإعدادات",
    "settings.theme": "المظهر",
    "settings.language": "اللغة",
    "settings.profile": "الملف الشخصي",
    "settings.account": "الحساب",
    light: "فاتح",
    dark: "داكن",
    logout: "تسجيل الخروج",
    profile: "الملف الشخصي",
    search: "بحث",
    actions: "الإجراءات",
    edit: "تعديل",
    delete: "حذف",
    save: "حفظ",
    cancel: "إلغاء",
    add: "إضافة",
    back: "رجوع",
    loading: "جاري التحميل...",
    nodata: "لا توجد بيانات متاحة",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("language");
    if (
      stored === "en" ||
      stored === "es" ||
      stored === "fr" ||
      stored === "ar"
    ) {
      return stored;
    }
    return "en";
  });

  React.useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
