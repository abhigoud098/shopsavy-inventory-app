import bcrypt from "bcryptjs";
import prisma from "../prisma/prisma.service";

export interface RegisterAdminInput {
  name: string;
  email: string;
  phone: string;
  pin: string;
  password: string;
  shopName: string;
  tagline?: string;
  gstin?: string;
  address?: string;
  currency?: string;
  currencyCode?: string;
  invoicePrefix?: string;
  storeName?: string;
}

export async function loginAdmin({
  identifier,
  password,
}: {
  identifier: string;
  password: string;
}) {
  const cleanId = identifier.trim();
  const digits = cleanId.replace(/\D/g, "");
  const phoneCandidates = digits
    ? [cleanId, digits, `+${digits}`, `+91${digits}`]
    : [cleanId];

  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { email: cleanId.toLowerCase() },
        ...phoneCandidates.map((p) => ({ phone: p })),
      ],
    },
  });

  if (!user) return null;

  const isHashed =
    user.password.startsWith("$2a$") ||
    user.password.startsWith("$2b$") ||
    user.password.startsWith("$2y$");

  const valid = isHashed
    ? await bcrypt.compare(password, user.password)
    : user.password === password;

  if (!valid) return null;

  const { password: _, ...safeUser } = user;
  return safeUser;
}

export async function registerAdminWithShop(input: RegisterAdminInput) {
  const email = input.email.trim().toLowerCase();
  const phone = input.phone.trim();

  const existing = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { phone }],
    },
  });

  if (existing) {
    throw new Error("An account with this email or phone already exists.");
  }

  const hashedPassword = await bcrypt.hash(input.password, 10);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        name: input.name.trim(),
        email,
        phone,
        password: hashedPassword,
        role: "OWNER",
      },
    });

    const storeId = `store_${Date.now()}`;
    const storeCode = `STR-${Math.floor(100 + Math.random() * 900)}`;

    const store = await tx.store.create({
      data: {
        id: storeId,
        name: (input.storeName || `${input.shopName} Main Store`).trim(),
        code: storeCode,
        ownerId: user.id,
        isDefault: true,
      },
    });

    const settings = await tx.businessSetting.upsert({
      where: { id: "default" },
      update: {
        shopName: input.shopName.trim(),
        tagline: input.tagline?.trim() || "Retail & Inventory Management",
        ownerName: input.name.trim(),
        phone,
        email,
        gstin: input.gstin?.trim() || null,
        address: input.address?.trim() || null,
        currency: input.currency || "₹",
        currencyCode: input.currencyCode || "INR",
        invoicePrefix: input.invoicePrefix?.trim() || "INV-",
        activeStoreId: store.id,
      },
      create: {
        id: "default",
        shopName: input.shopName.trim(),
        tagline: input.tagline?.trim() || "Retail & Inventory Management",
        ownerName: input.name.trim(),
        phone,
        email,
        gstin: input.gstin?.trim() || null,
        address: input.address?.trim() || null,
        currency: input.currency || "₹",
        currencyCode: input.currencyCode || "INR",
        invoicePrefix: input.invoicePrefix?.trim() || "INV-",
        activeStoreId: store.id,
      },
    });

    await tx.staff.upsert({
      where: { phone },
      update: {
        name: input.name.trim(),
        role: "OWNER",
        email,
        pin: input.pin.trim(),
        active: true,
      },
      create: {
        id: `staff_${user.id}`,
        name: input.name.trim(),
        phone,
        role: "OWNER",
        email,
        pin: input.pin.trim(),
        avatar: "👑",
        active: true,
      },
    });

    const { password: _, ...safeUser } = user;
    return { user: safeUser, store, settings };
  });
}

export async function verifyStaffPin({
  staffId,
  pin,
}: {
  staffId: string;
  pin: string;
}) {
  const staff = await prisma.staff.findUnique({ where: { id: staffId } });
  if (!staff || !staff.active || staff.pin !== pin) {
    return null;
  }
  const { pin: _, ...safeStaff } = staff;
  return safeStaff;
}

export async function resetAdminPassword({
  identifier,
  pin,
  newPassword,
}: {
  identifier: string;
  pin: string;
  newPassword: string;
}) {
  const cleanId = identifier.trim();
  const digits = cleanId.replace(/\D/g, "");
  const phoneCandidates = digits
    ? [cleanId, digits, `+${digits}`, `+91${digits}`]
    : [cleanId];

  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { email: cleanId.toLowerCase() },
        ...phoneCandidates.map((p) => ({ phone: p })),
      ],
    },
  });

  if (!user) {
    throw new Error("Invalid account details or Admin PIN.");
  }

  const staff = await prisma.staff.findFirst({
    where: {
      OR: [
        ...(user.email ? [{ email: user.email }] : []),
        ...(user.phone ? [{ phone: user.phone }] : []),
      ],
      role: "OWNER",
    },
  });

  if (!staff || staff.pin !== pin.trim()) {
    throw new Error("Invalid account details or Admin PIN.");
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({
    where: { id: user.id },
    data: { password: hashedPassword },
  });

  return true;
}
