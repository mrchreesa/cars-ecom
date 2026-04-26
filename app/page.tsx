"use client";
import type React from "react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { Poppins } from "next/font/google";
import { Bike, Car, ShoppingCart, MapPin, Calendar, Star, Search, Trash2, X, Filter, Heart, Sparkles, Zap, Shield, Clock } from "lucide-react";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	display: "swap",
});
// Theme configuration for light and dark mode
const theme = {
	light: {
		primary: "#5D3FD3",
		secondary: "#FF6B6B",
		accent: "#00C9A7",
		background: "#F8F9FA",
		card: "#FFFFFF",
		text: "#2D3748",
		textLight: "#718096",
		border: "#E2E8F0",
	},
	dark: {
		primary: "#7C4DFF",
		secondary: "#FF8A8A",
		accent: "#00E5BD",
		background: "#1A202C",
		card: "#2D3748",
		text: "#F7FAFC",
		textLight: "#A0AEC0",
		border: "#4A5568",
	},
};
// Sample vehicle data for the application
const vehicleData = [
	{
		id: 1,
		name: "Royal Enfield Classic 350",
		type: "2-wheeler",
		category: "motorcycle",
		pricePerDay: 899,
		fuelType: "Petrol",
		isElectric: false,
		transmission: "Manual",
		seatingCapacity: 2,
		rating: 4.7,
		reviews: 183,
		location: "New York, NY",
		availability: true,
		discount: 10,
		imageUrl: "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/new-classic-350/studio-shots/360/cammando-sand/01.png",
	},
	{
		id: 2,
		name: "Honda Activa 6G",
		type: "2-wheeler",
		category: "scooter",
		pricePerDay: 499,
		fuelType: "Petrol",
		isElectric: false,
		transmission: "Automatic",
		seatingCapacity: 2,
		rating: 4.5,
		reviews: 253,
		location: "Los Angeles, CA",
		availability: true,
		discount: 0,
		imageUrl: "https://imgd.aeplcdn.com/664x374/n/bw/models/colors/honda-select-model-black-1674535477895.png?q=80",
	},
	{
		id: 3,
		name: "TVS Jupiter",
		type: "2-wheeler",
		category: "scooter",
		pricePerDay: 450,
		fuelType: "Petrol",
		isElectric: false,
		transmission: "Automatic",
		seatingCapacity: 2,
		rating: 4.3,
		reviews: 176,
		location: "Chicago, IL",
		availability: true,
		discount: 5,
		imageUrl: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/192545/tvs-jupiter-right-front-three-quarter7.jpeg?isig=0&wm=3&q=75",
	},
	{
		id: 4,
		name: "Ather 450X",
		type: "2-wheeler",
		category: "scooter",
		pricePerDay: 799,
		fuelType: "Electric",
		isElectric: true,
		transmission: "Automatic",
		seatingCapacity: 2,
		rating: 4.8,
		reviews: 122,
		location: "Houston, TX",
		availability: true,
		discount: 0,
		featured: true,
		imageUrl: "https://imgd.aeplcdn.com/664x374/n/cw/ec/147925/450x-right-front-three-quarter.jpeg?isig=0&q=80",
	},
	{
		id: 5,
		name: "KTM Duke 250",
		type: "2-wheeler",
		category: "motorcycle",
		pricePerDay: 1299,
		fuelType: "Petrol",
		isElectric: false,
		transmission: "Manual",
		seatingCapacity: 2,
		rating: 4.6,
		reviews: 98,
		location: "Phoenix, AZ",
		availability: true,
		discount: 0,
		imageUrl: "https://cdn.bikedekho.com/processedimages/ktm/2024-250-duke/source/2024-250-duke6707ce8475b68.jpg",
	},
	{
		id: 6,
		name: "Maruti Suzuki Swift",
		type: "4-wheeler",
		category: "hatchback",
		pricePerDay: 1499,
		fuelType: "Petrol",
		isElectric: false,
		transmission: "Manual",
		seatingCapacity: 5,
		rating: 4.4,
		reviews: 267,
		location: "Philadelphia, PA",
		availability: true,
		discount: 8,
		imageUrl: "https://imgd.aeplcdn.com/664x374/n/cw/ec/159099/swift-exterior-right-front-three-quarter-31.jpeg?isig=0&q=80",
	},
	{
		id: 7,
		name: "Hyundai Creta",
		type: "4-wheeler",
		category: "suv",
		pricePerDay: 2499,
		fuelType: "Diesel",
		isElectric: false,
		transmission: "Automatic",
		seatingCapacity: 5,
		rating: 4.7,
		reviews: 189,
		location: "San Antonio, TX",
		availability: true,
		discount: 0,
		imageUrl: "https://imgd.aeplcdn.com/664x374/n/cw/ec/106815/creta-exterior-right-front-three-quarter-5.jpeg?isig=0&q=80",
	},
	{
		id: 8,
		name: "Toyota Innova Crysta",
		type: "4-wheeler",
		category: "mpv",
		pricePerDay: 2999,
		fuelType: "Diesel",
		isElectric: false,
		transmission: "Automatic",
		seatingCapacity: 7,
		rating: 4.8,
		reviews: 231,
		location: "San Diego, CA",
		availability: true,
		discount: 0,
		featured: true,
		imageUrl: "https://static3.toyotabharat.com/images/showroom/innova-mmc/unmatched-unrivaled-banner1600x850.jpg",
	},
	{
		id: 9,
		name: "Tata Nexon EV",
		type: "4-wheeler",
		category: "suv",
		pricePerDay: 2299,
		fuelType: "Electric",
		isElectric: true,
		transmission: "Automatic",
		seatingCapacity: 5,
		rating: 4.6,
		reviews: 148,
		location: "Dallas, TX",
		availability: true,
		discount: 12,
		imageUrl: "https://imgd.aeplcdn.com/664x374/n/cw/ec/149123/nexon-ev-exterior-right-front-three-quarter-74.jpeg?isig=0&q=80",
	},
	{
		id: 10,
		name: "Mercedes-Benz E-Class",
		type: "4-wheeler",
		category: "luxury",
		pricePerDay: 8999,
		fuelType: "Petrol",
		isElectric: false,
		transmission: "Automatic",
		seatingCapacity: 5,
		rating: 4.9,
		reviews: 87,
		location: "San Jose, CA",
		availability: true,
		discount: 0,
		featured: true,
		imageUrl: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/E-Class/9790/1728652931654/front-left-side-47.jpg",
	},
];

// Sample locations for the application
const locations = ["New York", "Los Angeles", "Chicago", "Miami", "Seattle", "Boston", "San Francisco", "Austin", "Denver", "Las Vegas"];

// Type definitions for the Vehicle object
type Vehicle = {
	id: number;
	name: string;
	type: string;
	category: string;
	pricePerDay: number;
	fuelType: string;
	isElectric: boolean;
	transmission: string;
	seatingCapacity: number;
	rating: number;
	reviews: number;
	location: string;
	availability: boolean;
	discount: number;
	imageUrl: string;
	featured?: boolean;
};

// Type definitions for the CartItem object
type CartItem = {
	id: number;
	days: number;
};

export default function VehicleRentalApp() {
	// Theme and display state
	const [isDarkMode, setIsDarkMode] = useState(false);
	const currentTheme = isDarkMode ? theme.dark : theme.light;
	const [vehicles, setVehicles] = useState<Vehicle[]>(vehicleData);
	const [locations, setLocations] = useState<string[]>([]);
	// Cart and wishlist state
	const [cart, setCart] = useState<CartItem[]>([]);
	const [wishlist, setWishlist] = useState<number[]>([]);
	// Filter and search state
	const [filter, setFilter] = useState("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [location, setLocation] = useState("");
	const [pickupDate, setPickupDate] = useState("");
	const [returnDate, setReturnDate] = useState("");
	// UI state for modals and panels
	const [showCart, setShowCart] = useState(false);
	const [showFilters, setShowFilters] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
	const [priceRange, setPriceRange] = useState([0, 10000]);
	const [sortBy, setSortBy] = useState("recommended");
	const [showNotification, setShowNotification] = useState(false);
	const [notificationMessage, setNotificationMessage] = useState("");
	const [bookingSuccess, setBookingSuccess] = useState(false);
	// Rental duration state
	const [useDaysInput, setUseDaysInput] = useState(false);
	const [manualDays, setManualDays] = useState(1);

	const scrollPosRef = useRef(0);

	// Update vehicle locations to US cities
	useEffect(() => {
		const usCities = ["New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX", "Phoenix, AZ", "Philadelphia, PA", "San Antonio, TX", "San Diego, CA", "Dallas, TX", "San Jose, CA"];

		// Create a modified vehicles array with US locations
		const updatedVehicles = vehicles.map((vehicle, index) => {
			return {
				...vehicle,
				location: usCities[index % usCities.length], // Cycle through cities if more vehicles than cities
			};
		});

		setVehicles(updatedVehicles);
		setLocations(usCities);
	}, []); // Empty dependency array means this runs once on component mount

	// Handle body scroll locking when modals are open
	useEffect(() => {
		const isModalOpen = modalOpen || showCart || bookingSuccess || showFilters;
		if (isModalOpen) {
			scrollPosRef.current = window.pageYOffset;
			const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
			document.body.style.overflow = "hidden";
			document.body.style.position = "fixed";
			document.body.style.top = `-${scrollPosRef.current}px`;
			document.body.style.width = "100%";
			document.body.style.paddingRight = `${scrollBarWidth}px`;
		} else {
			document.body.style.overflow = "";
			document.body.style.position = "";
			document.body.style.top = "";
			document.body.style.width = "";
			document.body.style.paddingRight = "";
			window.scrollTo(0, scrollPosRef.current);
		}

		return () => {
			document.body.style.overflow = "";
			document.body.style.position = "";
			document.body.style.top = "";
			document.body.style.width = "";
			document.body.style.paddingRight = "";
		};
	}, [modalOpen, showCart, bookingSuccess, showFilters]);

	// Calculate the number of days for the rental
	const calculateDays = () => {
		if (useDaysInput) return manualDays;
		if (!pickupDate || !returnDate) return 1;
		const pickup = new Date(pickupDate);
		const returnD = new Date(returnDate);
		const diffTime = Math.abs(returnD.getTime() - pickup.getTime());
		const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
		return diffDays || 1;
	};

	// Format the date for display
	const formatDisplayDate = (dateString: string) => {
		if (!dateString) return "";
		return format(new Date(dateString), "MMM dd, yyyy");
	};

	// Calculate the number of days for the rental
	const rentalDays = calculateDays();

	// Filter and sort the vehicles based on the current state
	const filteredVehicles = vehicles
		.filter((v) => {
			return (filter === "all" || v.type === filter || (filter === "electric" && v.isElectric) || v.category === filter) && v.name.toLowerCase().includes(searchQuery.toLowerCase()) && (!location || v.location === location) && v.pricePerDay >= priceRange[0] && v.pricePerDay <= priceRange[1];
		})
		.sort((a, b) => {
			if (sortBy === "price-low") {
				return a.pricePerDay - b.pricePerDay;
			} else if (sortBy === "price-high") {
				return b.pricePerDay - a.pricePerDay;
			} else if (sortBy === "rating") {
				return b.rating - a.rating;
			}
			return 0;
		});

	// Calculate the total price for the cart
	const totalPrice = cart.reduce((total, item) => {
		const vehicle = vehicles.find((v) => v.id === item.id);
		if (!vehicle) return total;
		const discountedPrice = vehicle.pricePerDay * (1 - (vehicle.discount || 0) / 100);
		return total + discountedPrice * rentalDays;
	}, 0);

	// Add a vehicle to the cart
	const addToCart = (vehicle: Vehicle) => {
		if (!cart.find((item) => item.id === vehicle.id)) {
			setCart([...cart, { id: vehicle.id, days: rentalDays }]);
			showNotificationMessage(`${vehicle.name} added to cart`);
		} else {
			showNotificationMessage("This vehicle is already in your cart");
		}
	};

	// Remove a vehicle from the cart
	const removeFromCart = (id: number) => {
		const vehicle = vehicles.find((v) => v.id === id);
		setCart(cart.filter((item) => item.id !== id));
		if (vehicle) {
			showNotificationMessage(`${vehicle.name} removed from cart`);
		} else {
			showNotificationMessage("Vehicle not found");
		}
	};

	// Toggle a vehicle in the wishlist
	const toggleWishlist = (id: number) => {
		if (wishlist.includes(id)) {
			setWishlist(wishlist.filter((itemId) => itemId !== id));
			showNotificationMessage("Removed from wishlist");
		} else {
			setWishlist([...wishlist, id]);
			showNotificationMessage("Added to wishlist");
		}
	};

	// Open the vehicle modal
	const openVehicleModal = (vehicle: Vehicle) => {
		setSelectedVehicle(vehicle);
		setModalOpen(true);
	};

	// Show a notification message
	const showNotificationMessage = (message: string) => {
		setNotificationMessage(message);
		setShowNotification(true);
		setTimeout(() => {
			setShowNotification(false);
		}, 3000);
	};

	// Handle the booking process
	const handleBooking = () => {
		if (cart.length === 0) {
			showNotificationMessage("Your cart is empty");
			return;
		}

		if (!useDaysInput && (!pickupDate || !returnDate)) {
			showNotificationMessage("Please select pickup and return dates");
			return;
		}

		setCart([]);
		setBookingSuccess(true);
		setShowCart(false);
	};

	const toggleDarkMode = () => {
		setIsDarkMode(!isDarkMode);
	};

	return (
		<div className={`min-h-screen ${poppins.className}`} style={{ backgroundColor: currentTheme.background }}>
			{/* Booking success modal */}
			<AnimatePresence>
				{bookingSuccess && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 0.5 }}
							exit={{ opacity: 0 }}
							className="fixed inset-0 z-50 backdrop-blur-md"
							style={{
								backgroundColor: isDarkMode ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.2)",
							}}
							onClick={() => setBookingSuccess(false)}
						></motion.div>
						<motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 rounded-xl shadow-xl p-8 w-11/12 max-w-md" style={{ backgroundColor: currentTheme.card }}>
							<div className="text-center">
								<div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: `${currentTheme.accent}20` }}>
									<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={currentTheme.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
										<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
										<polyline points="22 4 12 14.01 9 11.01"></polyline>
									</svg>
								</div>
								<h3 className="text-2xl font-bold mb-3" style={{ color: currentTheme.text }}>
									Booking Successful!
								</h3>
								<p className="mb-6" style={{ color: currentTheme.textLight }}>
									Your booking has been confirmed. You will receive a confirmation email shortly.
								</p>
								{useDaysInput ? (
									<div className="p-4 rounded-lg mb-6" style={{ backgroundColor: `${currentTheme.primary}10` }}>
										<p className="text-sm mb-2 flex justify-center items-center" style={{ color: currentTheme.text }}>
											<Calendar className="mr-2" size={16} style={{ color: currentTheme.primary }} />
											<span className="font-medium" style={{ color: currentTheme.primary }}>
												Duration:
											</span>
											<span className="ml-2">
												{manualDays} {manualDays === 1 ? "day" : "days"}
											</span>
										</p>
									</div>
								) : (
									pickupDate &&
									returnDate && (
										<div className="p-4 rounded-lg mb-6" style={{ backgroundColor: `${currentTheme.primary}10` }}>
											<p className="text-sm mb-2" style={{ color: currentTheme.text }}>
												<span className="font-medium" style={{ color: currentTheme.primary }}>
													Pickup:
												</span>{" "}
												{formatDisplayDate(pickupDate)}
											</p>
											<p className="text-sm" style={{ color: currentTheme.text }}>
												<span className="font-medium" style={{ color: currentTheme.primary }}>
													Return:
												</span>{" "}
												{formatDisplayDate(returnDate)}
											</p>
										</div>
									)
								)}
								<button
									onClick={() => setBookingSuccess(false)}
									className="px-6 py-3 rounded-lg font-medium transition duration-300 cursor-pointer"
									style={{
										backgroundColor: currentTheme.primary,
										color: "#FFFFFF",
									}}
								>
									Continue Exploring
								</button>
							</div>
						</motion.div>
					</>
				)}
			</AnimatePresence>

			{/* Notification message */}
			<AnimatePresence>
				{showNotification && (
					<motion.div
						initial={{ opacity: 0, y: 50 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 50 }}
						className="fixed bottom-5 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg"
						style={{
							backgroundColor: isDarkMode ? "#2D3748" : "#1A202C",
							color: "#FFFFFF",
						}}
					>
						{notificationMessage}
					</motion.div>
				)}
			</AnimatePresence>

			{/* Header */}
			<header className="sticky top-0 z-40 shadow-sm" style={{ backgroundColor: currentTheme.card }}>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center py-4">
						<div className="flex items-center">
							<div className="text-2xl font-bold" style={{ color: currentTheme.primary }}>
								CarGo
							</div>
						</div>

						<div className="flex items-center space-x-5">
							<button
								onClick={toggleDarkMode}
								className="text-sm font-medium rounded-full p-2 transition-colors duration-200 cursor-pointer"
								style={{
									backgroundColor: `${currentTheme.primary}20`,
									color: currentTheme.primary,
								}}
							>
								{isDarkMode ? (
									<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
										<circle cx="12" cy="12" r="5"></circle>
										<line x1="12" y1="1" x2="12" y2="3"></line>
										<line x1="12" y1="21" x2="12" y2="23"></line>
										<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
										<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
										<line x1="1" y1="12" x2="3" y2="12"></line>
										<line x1="21" y1="12" x2="23" y2="12"></line>
										<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
										<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
									</svg>
								) : (
									<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
										<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
									</svg>
								)}
							</button>

							<button onClick={() => setShowCart(!showCart)} className="relative transition-colors duration-200 cursor-pointer" style={{ color: currentTheme.text }}>
								<ShoppingCart size={22} />
								{cart.length > 0 && (
									<span
										className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center text-xs font-medium rounded-full"
										style={{
											backgroundColor: currentTheme.secondary,
											color: "#FFFFFF",
										}}
									>
										{cart.length}
									</span>
								)}
							</button>
						</div>
					</div>
				</div>
			</header>

			{/* Hero section */}
			<section
				className="relative py-24 md:py-32 overflow-hidden"
				style={{
					background: `linear-gradient(135deg, ${currentTheme.primary} 0%, ${currentTheme.accent} 100%)`,
					color: "#FFFFFF",
				}}
			>
				<div className="absolute inset-0 overflow-hidden opacity-10">
					<div className="absolute -right-5 -top-5 w-40 h-40 md:w-64 md:h-64 rounded-full" style={{ backgroundColor: "#FFFFFF" }}></div>
					<div className="absolute left-1/4 top-1/4 w-20 h-20 rounded-full" style={{ backgroundColor: "#FFFFFF" }}></div>
					<div className="absolute right-1/4 bottom-10 w-32 h-32 rounded-full" style={{ backgroundColor: "#FFFFFF" }}></div>
					<div className="absolute left-10 bottom-32 w-24 h-24 rounded-full" style={{ backgroundColor: "#FFFFFF" }}></div>
				</div>

				<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col lg:flex-row items-center justify-between">
						<div className="text-center lg:text-left w-full lg:w-1/2 mb-12 lg:mb-0">
							<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mb-6 inline-block">
								<span className="px-4 py-1.5 rounded-full text-sm font-medium bg-white bg-opacity-20 backdrop-blur-sm text-black">#1 Vehicle Rental Service in the USA</span>
							</motion.div>
							<motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
								Rent Your{" "}
								<span className="inline-block relative">
									Perfect
									<svg className="absolute -bottom-2 w-full h-3 opacity-70" viewBox="0 0 200 15" xmlns="http://www.w3.org/2000/svg">
										<path d="M1 11C20.9706 5.88878 70.9706 -3.11122 119 3.88878C167.029 10.8888 187.029 12.8888 199 11" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none" />
									</svg>
								</span>{" "}
								Ride
							</motion.h1>
							<motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="text-xl opacity-90 mb-10 max-w-lg mx-auto lg:mx-0">
								Choose from a wide range of premium vehicles at affordable prices. Book instantly and hit the road with confidence!
							</motion.p>

							<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex flex-wrap justify-center lg:justify-start gap-8 mb-8 text-center">
								<div>
									<div className="text-3xl font-bold mb-1">10K+</div>
									<div className="text-sm opacity-80">Happy Customers</div>
								</div>
								<div>
									<div className="text-3xl font-bold mb-1">100+</div>
									<div className="text-sm opacity-80">Cities Covered</div>
								</div>
								<div>
									<div className="text-3xl font-bold mb-1">500+</div>
									<div className="text-sm opacity-80">Premium Vehicles</div>
								</div>
							</motion.div>
						</div>

						<motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="w-full lg:w-[500px]">
							<div className={`${!isDarkMode ? "bg-white bg-opacity-15" : "bg-gray-800 bg-opacity-30"} backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-xl border ${!isDarkMode ? "border-black border-opacity-20" : "border-gray-600 border-opacity-30"}`}>
								<h2 className="text-xl md:text-2xl font-bold mb-6 text-center drop-shadow-md" style={{ color: isDarkMode ? "white" : "black" }}>
									Find Your Ideal Vehicle
								</h2>

								<div className="space-y-5">
									<div className="relative">
										<div className="flex items-center absolute inset-y-0 left-0 pl-4" style={{ color: isDarkMode ? "white" : "black" }}>
											<MapPin size={20} />
										</div>
										<select
											className="w-full pl-12 pr-4 py-3.5 rounded-xl border appearance-none focus:outline-none focus:ring-2 transition-all duration-200 cursor-pointer"
											value={location}
											onChange={(e) => setLocation(e.target.value)}
											style={{
												backgroundColor: isDarkMode ? "rgba(23, 23, 23, 0.4)" : "rgba(255,255,255,0.25)",
												color: isDarkMode ? "white" : "black",
												borderColor: isDarkMode ? "rgba(255,255,255,0.2)" : "black",
												boxShadow: "none",
												textShadow: !isDarkMode ? "0px 1px 2px rgba(0,0,0,0.2)" : "none",
											}}
										>
											<option value="" disabled>
												Select Location
											</option>
											{locations.map((loc) => (
												<option key={loc} value={loc}>
													{loc}
												</option>
											))}
										</select>
									</div>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
										<div className="relative">
											<div className="flex items-center absolute inset-y-0 left-0 pl-4" style={{ color: isDarkMode ? "white" : "black" }}>
												<Calendar size={20} />
											</div>
											<input
												type="date"
												className="w-full pl-12 pr-4 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-200 cursor-pointer"
												value={pickupDate}
												onChange={(e) => setPickupDate(e.target.value)}
												min={new Date().toISOString().split("T")[0]}
												placeholder="Pickup Date"
												style={{
													backgroundColor: isDarkMode ? "rgba(23, 23, 23, 0.4)" : "rgba(255,255,255,0.25)",
													color: isDarkMode ? "white" : "black",
													borderColor: isDarkMode ? "rgba(255,255,255,0.2)" : "black",
													textShadow: !isDarkMode ? "0px 1px 2px rgba(0,0,0,0.2)" : "none",
												}}
											/>
										</div>

										<div className="relative">
											<div className="flex items-center absolute inset-y-0 left-0 pl-4" style={{ color: isDarkMode ? "white" : "black" }}>
												<Calendar size={20} />
											</div>
											<input
												type="date"
												className="w-full pl-12 pr-4 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-200 cursor-pointer"
												value={returnDate}
												onChange={(e) => setReturnDate(e.target.value)}
												min={pickupDate || new Date().toISOString().split("T")[0]}
												placeholder="Return Date"
												style={{
													backgroundColor: isDarkMode ? "rgba(23, 23, 23, 0.4)" : "rgba(255,255,255,0.25)",
													color: isDarkMode ? "white" : "black",
													borderColor: isDarkMode ? "rgba(255,255,255,0.2)" : "black",
													textShadow: !isDarkMode ? "0px 1px 2px rgba(0,0,0,0.2)" : "none",
												}}
											/>
										</div>
									</div>

									<button
										onClick={() => {
											if (location && pickupDate && returnDate) {
												const vehiclesSection = document.getElementById("vehicles-section");
												if (vehiclesSection) {
													vehiclesSection.scrollIntoView({
														behavior: "smooth",
													});
												}
											} else {
												showNotificationMessage("Please fill all fields");
											}
										}}
										className="w-full py-4 mt-2 rounded-xl font-medium transition duration-300 flex items-center justify-center bg-blue-500 cursor-pointer"
									>
										<Search size={18} className="mr-2" />
										Find Vehicles
									</button>

									<div className="pt-4 mt-4 border-t border-opacity-30">
										<div className="flex items-center justify-center gap-4">
											<div className="flex items-center">
												<Shield size={16} className="mr-1.5" />
												<span className="text-xs font-medium drop-shadow-sm" style={{ color: isDarkMode ? "white" : "inherit" }}>
													Secure Booking
												</span>
											</div>
											<div className="flex items-center">
												<Clock size={16} className="mr-1.5" />
												<span className="text-xs font-medium drop-shadow-sm" style={{ color: isDarkMode ? "white" : "inherit" }}>
													24/7 Support
												</span>
											</div>
											<div className="flex items-center">
												<Sparkles size={16} className="mr-1.5" />
												<span className="text-xs font-medium drop-shadow-sm" style={{ color: isDarkMode ? "white" : "inherit" }}>
													Best Rates
												</span>
											</div>
										</div>
									</div>
								</div>
							</div>
						</motion.div>
					</div>
				</motion.div>
			</section>

			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				{/* Vehicle listing section */}
				<section id="vehicles-section" className="mt-16">
					<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
						<h2 className="text-3xl font-bold mb-4 md:mb-0" style={{ color: currentTheme.primary }}>
							Available Vehicles
						</h2>
						<div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
							<button
								onClick={() => setShowFilters(!showFilters)}
								className="flex items-center space-x-2 px-4 py-2 rounded-lg transition duration-200 cursor-pointer"
								style={{
									backgroundColor: `${currentTheme.primary}15`,
									color: currentTheme.primary,
								}}
							>
								<Filter size={18} />
								<span>Filters</span>
							</button>

							<select
								className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 transition-all duration-200"
								value={sortBy}
								onChange={(e) => setSortBy(e.target.value)}
								style={{
									backgroundColor: currentTheme.card,
									color: currentTheme.text,
									borderColor: currentTheme.border,
								}}
							>
								<option value="recommended">Recommended</option>
								<option value="price-low">Price: Low to High</option>
								<option value="price-high">Price: High to Low</option>
								<option value="rating">Rating</option>
							</select>
						</div>
					</div>

					<AnimatePresence>
						{showFilters && (
							<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="rounded-xl shadow-md mb-8 overflow-hidden" style={{ backgroundColor: currentTheme.card }}>
								<div className="p-6">
									<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
										<div>
											<h3 className="font-medium mb-4" style={{ color: currentTheme.primary }}>
												Vehicle Type
											</h3>
											<div className="space-y-3">
												<label className="flex items-center cursor-pointer">
													<input type="radio" name="type" checked={filter === "all"} onChange={() => setFilter("all")} className="mr-3" style={{ accentColor: currentTheme.primary }} />
													<span style={{ color: currentTheme.text }}>All Vehicles</span>
												</label>
												<label className="flex items-center cursor-pointer">
													<input type="radio" name="type" checked={filter === "2-wheeler"} onChange={() => setFilter("2-wheeler")} className="mr-3" style={{ accentColor: currentTheme.primary }} />
													<span style={{ color: currentTheme.text }}>2-Wheelers</span>
												</label>
												<label className="flex items-center cursor-pointer">
													<input type="radio" name="type" checked={filter === "4-wheeler"} onChange={() => setFilter("4-wheeler")} className="mr-3" style={{ accentColor: currentTheme.primary }} />
													<span style={{ color: currentTheme.text }}>4-Wheelers</span>
												</label>
												<label className="flex items-center cursor-pointer">
													<input type="radio" name="type" checked={filter === "electric"} onChange={() => setFilter("electric")} className="mr-3" style={{ accentColor: currentTheme.primary }} />
													<span style={{ color: currentTheme.text }}>Electric Vehicles</span>
												</label>
											</div>
										</div>

										<div>
											<h3 className="font-medium mb-4" style={{ color: currentTheme.primary }}>
												Category
											</h3>
											<div className="space-y-3">
												<label className="flex items-center cursor-pointer">
													<input type="radio" name="category" checked={filter === "motorcycle"} onChange={() => setFilter("motorcycle")} className="mr-3" style={{ accentColor: currentTheme.primary }} />
													<span style={{ color: currentTheme.text }}>Motorcycles</span>
												</label>
												<label className="flex items-center cursor-pointer">
													<input type="radio" name="category" checked={filter === "scooter"} onChange={() => setFilter("scooter")} className="mr-3" style={{ accentColor: currentTheme.primary }} />
													<span style={{ color: currentTheme.text }}>Scooters</span>
												</label>
												<label className="flex items-center cursor-pointer">
													<input type="radio" name="category" checked={filter === "luxury"} onChange={() => setFilter("luxury")} className="mr-3" style={{ accentColor: currentTheme.primary }} />
													<span style={{ color: currentTheme.text }}>Luxury</span>
												</label>
												<label className="flex items-center cursor-pointer">
													<input type="radio" name="category" checked={filter === "suv"} onChange={() => setFilter("suv")} className="mr-3" style={{ accentColor: currentTheme.primary }} />
													<span style={{ color: currentTheme.text }}>SUVs</span>
												</label>
											</div>
										</div>

										<div>
											<h3 className="font-medium mb-4" style={{ color: currentTheme.primary }}>
												Price Range
											</h3>
											<div className="space-y-4">
												<div className="flex justify-between text-sm" style={{ color: currentTheme.textLight }}>
													<span>${priceRange[0]}</span>
													<span>${priceRange[1]}</span>
												</div>
												<input type="range" min="0" max="10000" step="500" value={priceRange[0]} onChange={(e) => setPriceRange([Number.parseInt(e.target.value), priceRange[1]])} className="w-full" style={{ accentColor: currentTheme.primary }} />
												<input type="range" min="0" max="10000" step="500" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])} className="w-full" style={{ accentColor: currentTheme.primary }} />
											</div>
										</div>
									</div>

									<div className="flex justify-end mt-6">
										<button
											onClick={() => {
												setFilter("all");
												setPriceRange([0, 10000]);
												setShowFilters(false);
											}}
											className="px-4 py-2 font-medium hover:opacity-80 transition-opacity cursor-pointer"
											style={{ color: currentTheme.primary }}
										>
											Reset Filters
										</button>
									</div>
								</div>
							</motion.div>
						)}
					</AnimatePresence>

					<div className="mb-8">
						<div className="relative">
							<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none" style={{ color: currentTheme.textLight }}>
								<Search size={20} />
							</div>
							<input
								type="text"
								placeholder="Search vehicles..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-200"
								style={{
									backgroundColor: currentTheme.card,
									color: currentTheme.text,
									borderColor: currentTheme.border,
								}}
							/>
						</div>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{filteredVehicles.length > 0 ? (
							filteredVehicles.map((vehicle) => (
								<motion.div key={vehicle.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="rounded-xl shadow-md overflow-hidden" style={{ backgroundColor: currentTheme.card }}>
									<div className="relative">
										<img src={vehicle.imageUrl || "/placeholder.svg"} alt={vehicle.name} className="w-full h-56 object-cover" />
										<div className="absolute top-3 right-3">
											<button
												onClick={(e) => {
													e.stopPropagation();
													toggleWishlist(vehicle.id);
												}}
												className="p-2.5 rounded-full shadow-md cursor-pointer"
												style={{
													backgroundColor: currentTheme.card,
												}}
											>
												<Heart size={20} fill={wishlist.includes(vehicle.id) ? currentTheme.secondary : "none"} color={wishlist.includes(vehicle.id) ? currentTheme.secondary : currentTheme.text} />
											</button>
										</div>
										{vehicle.discount > 0 && (
											<div
												className="absolute top-3 left-3 px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer"
												style={{
													backgroundColor: currentTheme.secondary,
													color: "#FFFFFF",
												}}
											>
												{vehicle.discount}% OFF
											</div>
										)}
										{!vehicle.availability && (
											<div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
												<div
													className="px-4 py-2 rounded-lg font-medium transform rotate-12"
													style={{
														backgroundColor: currentTheme.secondary,
														color: "#FFFFFF",
													}}
												>
													Not Available
												</div>
											</div>
										)}
									</div>
									<div className="p-5">
										<div className="flex justify-between items-start">
											<h3 className="font-bold text-xl" style={{ color: currentTheme.text }}>
												{vehicle.name}
											</h3>
											<div className="flex items-center">
												<Star size={16} fill="#FFD700" color="#FFD700" />
												<span className="ml-1 text-sm" style={{ color: currentTheme.textLight }}>
													{vehicle.rating}
												</span>
											</div>
										</div>

										<div className="flex flex-wrap mt-3 text-sm gap-4" style={{ color: currentTheme.textLight }}>
											<div className="flex items-center">
												{vehicle.type === "2-wheeler" ? <Bike size={16} className="mr-1.5" /> : <Car size={16} className="mr-1.5" />}
												<span className="capitalize">{vehicle.category}</span>
											</div>
											<div className="flex items-center">
												<span className="font-medium mr-1.5" style={{ color: currentTheme.primary }}>
													Seats:
												</span>
												<span>{vehicle.seatingCapacity}</span>
											</div>
										</div>

										<div className="mt-3 flex items-center text-sm" style={{ color: currentTheme.textLight }}>
											<MapPin size={16} className="mr-1.5" />
											<span>{vehicle.location}</span>
										</div>

										<div className="mt-4">
											{vehicle.discount > 0 ? (
												<div className="flex items-center">
													<span className="text-2xl font-bold" style={{ color: currentTheme.primary }}>
														${Math.round(vehicle.pricePerDay * (1 - vehicle.discount / 100))}
													</span>
													<span className="ml-1" style={{ color: currentTheme.textLight }}>
														/day
													</span>
													<span className="ml-2 text-sm line-through" style={{ color: currentTheme.textLight }}>
														${vehicle.pricePerDay}
													</span>
												</div>
											) : (
												<div className="flex items-center">
													<span className="text-2xl font-bold" style={{ color: currentTheme.primary }}>
														${vehicle.pricePerDay}
													</span>
													<span className="ml-1" style={{ color: currentTheme.textLight }}>
														/day
													</span>
												</div>
											)}
										</div>

										<div className="mt-5 flex space-x-3">
											<button
												onClick={() => openVehicleModal(vehicle)}
												className="flex-1 py-2.5 rounded-lg font-medium transition duration-300 cursor-pointer"
												style={{
													backgroundColor: `${currentTheme.primary}15`,
													color: currentTheme.primary,
												}}
											>
												Details
											</button>
											<button
												onClick={() => vehicle.availability && addToCart(vehicle)}
												disabled={!vehicle.availability}
												className="flex-1 py-2.5 rounded-lg font-medium transition duration-300 cursor-pointer"
												style={{
													backgroundColor: vehicle.availability ? currentTheme.primary : `${currentTheme.textLight}50`,
													color: vehicle.availability ? "#FFFFFF" : currentTheme.textLight,
													cursor: vehicle.availability ? "pointer" : "not-allowed",
												}}
											>
												Book Now
											</button>
										</div>
									</div>
								</motion.div>
							))
						) : (
							<div className="col-span-1 md:col-span-2 lg:col-span-3 py-16 text-center">
								<div className="text-6xl mb-4 flex justify-center" style={{ color: `${currentTheme.textLight}50` }}>
									<Search size={80} />
								</div>
								<h3 className="text-xl font-medium mb-2" style={{ color: currentTheme.text }}>
									No vehicles found
								</h3>
								<p style={{ color: currentTheme.textLight }}>Try adjusting your search filters</p>
								<button
									onClick={() => {
										setFilter("all");
										setSearchQuery("");
										setLocation("");
										setPriceRange([0, 10000]);
									}}
									className="mt-6 px-6 py-3 rounded-lg font-medium transition duration-300 cursor-pointer"
									style={{
										backgroundColor: currentTheme.primary,
										color: "#FFFFFF",
									}}
								>
									Reset Filters
								</button>
							</div>
						)}
					</div>
				</section>
				{/* Features section */}
				<section className="my-12">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						<motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="p-6 rounded-xl shadow-md" style={{ backgroundColor: currentTheme.card }}>
							<div className="mb-4 p-3 inline-block rounded-full" style={{ backgroundColor: `${currentTheme.primary}15` }}>
								<Shield size={28} style={{ color: currentTheme.primary }} />
							</div>
							<h3 className="text-xl font-bold mb-3" style={{ color: currentTheme.text }}>
								Safe & Secure
							</h3>
							<p style={{ color: currentTheme.textLight }}>All our vehicles are regularly serviced and sanitized for your safety and peace of mind.</p>
						</motion.div>

						<motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="p-6 rounded-xl shadow-md" style={{ backgroundColor: currentTheme.card }}>
							<div className="mb-4 p-3 inline-block rounded-full" style={{ backgroundColor: `${currentTheme.primary}15` }}>
								<Clock size={28} style={{ color: currentTheme.primary }} />
							</div>
							<h3 className="text-xl font-bold mb-3" style={{ color: currentTheme.text }}>
								24/7 Support
							</h3>
							<p style={{ color: currentTheme.textLight }}>Our team is available round the clock to assist you with any issues or questions.</p>
						</motion.div>

						<motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="p-6 rounded-xl shadow-md" style={{ backgroundColor: currentTheme.card }}>
							<div className="mb-4 p-3 inline-block rounded-full" style={{ backgroundColor: `${currentTheme.primary}15` }}>
								<Zap size={28} style={{ color: currentTheme.primary }} />
							</div>
							<h3 className="text-xl font-bold mb-3" style={{ color: currentTheme.text }}>
								Affordable Prices
							</h3>
							<p style={{ color: currentTheme.textLight }}>Enjoy the best rates with no hidden charges or fees. Transparent pricing guaranteed.</p>
						</motion.div>
					</div>
				</section>
			</main>

			{/* Cart modal */}
			<AnimatePresence>
				{showCart && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 0.5 }}
							exit={{ opacity: 0 }}
							onClick={() => setShowCart(false)}
							className="fixed inset-0 z-40 backdrop-blur-md"
							style={{
								backgroundColor: isDarkMode ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.2)",
							}}
						></motion.div>

						<motion.div initial={{ opacity: 0, x: 300 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 300 }} transition={{ duration: 0.3 }} className="fixed top-0 right-0 bottom-0 w-full md:w-[450px] z-50 shadow-xl overflow-y-auto" style={{ backgroundColor: currentTheme.card }}>
							<div className="p-5 border-b" style={{ borderColor: currentTheme.border }}>
								<div className="flex justify-between items-center">
									<h2 className="text-xl font-bold" style={{ color: currentTheme.primary }}>
										Your Cart ({cart.length})
									</h2>
									<button onClick={() => setShowCart(false)} className="hover:opacity-70 transition-opacity cursor-pointer" style={{ color: currentTheme.text }}>
										<X size={24} />
									</button>
								</div>
							</div>

							<div className="p-5">
								{cart.length > 0 ? (
									<>
										<div
											className="mb-6 p-4 rounded-lg"
											style={{
												backgroundColor: `${currentTheme.primary}10`,
											}}
										>
											<div className="flex justify-between items-center mb-4">
												<h3 className="font-medium" style={{ color: currentTheme.text }}>
													Rental Duration
												</h3>
												<div
													className="flex items-center p-1 rounded-lg"
													style={{
														backgroundColor: currentTheme.background,
													}}
												>
													<button
														onClick={() => setUseDaysInput(false)}
														className={`px-3 py-1 text-sm rounded-md transition-colors cursor-pointer ${!useDaysInput ? "font-medium" : ""}`}
														style={{
															backgroundColor: !useDaysInput ? currentTheme.primary : "transparent",
															color: !useDaysInput ? "#FFFFFF" : currentTheme.textLight,
														}}
													>
														Dates
													</button>
													<button
														onClick={() => setUseDaysInput(true)}
														className={`px-3 py-1 text-sm rounded-md transition-colors cursor-pointer ${useDaysInput ? "font-medium" : ""}`}
														style={{
															backgroundColor: useDaysInput ? currentTheme.primary : "transparent",
															color: useDaysInput ? "#FFFFFF" : currentTheme.textLight,
														}}
													>
														Days
													</button>
												</div>
											</div>

											{useDaysInput ? (
												<div className="flex items-center">
													<div className="flex-1">
														<label htmlFor="days-input" className="block text-sm mb-1" style={{ color: currentTheme.textLight }}>
															Number of Days
														</label>
														<div className="flex items-center">
															<button
																onClick={() => setManualDays((prev) => Math.max(1, prev - 1))}
																className="p-2 rounded-l-md cursor-pointer"
																style={{
																	backgroundColor: currentTheme.background,
																	color: currentTheme.text,
																	borderRight: `1px solid ${currentTheme.border}`,
																}}
															>
																<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
																	<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
																</svg>
															</button>
															<input
																id="days-input"
																type="number"
																min="1"
																value={manualDays}
																onChange={(e) => {
																	const value = parseInt(e.target.value);
																	if (!isNaN(value) && value > 0) {
																		setManualDays(value);
																	}
																}}
																className="w-full p-2 text-center focus:outline-none cursor-pointer"
																style={{
																	backgroundColor: currentTheme.background,
																	color: currentTheme.text,
																}}
															/>
															<button
																onClick={() => setManualDays((prev) => prev + 1)}
																className="p-2 rounded-r-md cursor-pointer"
																style={{
																	backgroundColor: currentTheme.background,
																	color: currentTheme.text,
																	borderLeft: `1px solid ${currentTheme.border}`,
																}}
															>
																<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
																	<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
																</svg>
															</button>
														</div>
													</div>
													<div className="ml-4 text-2xl font-bold" style={{ color: currentTheme.primary }}>
														{manualDays} {manualDays === 1 ? "day" : "days"}
													</div>
												</div>
											) : (
												<div className="grid grid-cols-2 gap-3">
													<div>
														<label htmlFor="pickup-date" className="block text-sm mb-1" style={{ color: currentTheme.textLight }}>
															Pickup Date
														</label>
														<div className="relative">
															<div className="flex items-center absolute inset-y-0 left-0 pl-3" style={{ color: currentTheme.primary }}>
																<Calendar size={16} />
															</div>
															<input
																id="pickup-date"
																type="date"
																className="w-full pl-10 pr-3 py-2 rounded-lg border focus:outline-none"
																value={pickupDate}
																onChange={(e) => setPickupDate(e.target.value)}
																min={new Date().toISOString().split("T")[0]}
																style={{
																	backgroundColor: currentTheme.background,
																	color: currentTheme.text,
																	borderColor: currentTheme.border,
																}}
															/>
														</div>
													</div>
													<div>
														<label htmlFor="return-date" className="block text-sm mb-1" style={{ color: currentTheme.textLight }}>
															Return Date
														</label>
														<div className="relative">
															<div className="flex items-center absolute inset-y-0 left-0 pl-3" style={{ color: currentTheme.primary }}>
																<Calendar size={16} />
															</div>
															<input
																id="return-date"
																type="date"
																className="w-full pl-10 pr-3 py-2 rounded-lg border focus:outline-none"
																value={returnDate}
																onChange={(e) => setReturnDate(e.target.value)}
																min={pickupDate || new Date().toISOString().split("T")[0]}
																style={{
																	backgroundColor: currentTheme.background,
																	color: currentTheme.text,
																	borderColor: currentTheme.border,
																}}
															/>
														</div>
													</div>
													{pickupDate && returnDate && (
														<div
															className="col-span-2 text-center mt-2 py-1 rounded"
															style={{
																backgroundColor: `${currentTheme.primary}20`,
																color: currentTheme.primary,
															}}
														>
															<span className="font-medium">
																{calculateDays()} {calculateDays() === 1 ? "day" : "days"}
															</span>
															{" · "}
															<span>
																{formatDisplayDate(pickupDate)} - {formatDisplayDate(returnDate)}
															</span>
														</div>
													)}
												</div>
											)}
										</div>

										<div className="space-y-5">
											{cart.map((item) => {
												const vehicle = vehicles.find((v) => v.id === item.id);
												if (!vehicle) return null;

												const discountedPrice = vehicle.pricePerDay * (1 - (vehicle.discount || 0) / 100);
												const totalItemPrice = discountedPrice * rentalDays;

												return (
													<div key={vehicle.id} className="flex pb-5 border-b" style={{ borderColor: currentTheme.border }}>
														<img src={vehicle.imageUrl || "/placeholder.svg"} alt={vehicle.name} className="w-24 h-24 object-cover rounded-lg" />
														<div className="ml-4 flex-1">
															<div className="flex justify-between">
																<h3 className="font-medium" style={{ color: currentTheme.text }}>
																	{vehicle.name}
																</h3>
																<button onClick={() => removeFromCart(vehicle.id)} className="hover:opacity-70 transition-opacity cursor-pointer" style={{ color: currentTheme.textLight }}>
																	<Trash2 size={18} />
																</button>
															</div>
															<p className="text-sm mt-1" style={{ color: currentTheme.textLight }}>
																{vehicle.location}
															</p>
															<div className="flex justify-between items-end mt-3">
																<div>
																	<p className="text-sm" style={{ color: currentTheme.textLight }}>
																		${discountedPrice} x {rentalDays} {rentalDays === 1 ? "day" : "days"}
																	</p>
																</div>
																<div className="font-medium" style={{ color: currentTheme.primary }}>
																	${totalItemPrice}
																</div>
															</div>
														</div>
													</div>
												);
											})}
										</div>

										<div className="mt-8 pt-5 border-t" style={{ borderColor: currentTheme.border }}>
											<div className="flex justify-between mb-3" style={{ color: currentTheme.text }}>
												<span>Subtotal</span>
												<span className="font-medium" style={{ color: currentTheme.primary }}>
													${totalPrice}
												</span>
											</div>
											<div className="flex justify-between mb-3" style={{ color: currentTheme.text }}>
												<span>Taxes & Fees</span>
												<span className="font-medium" style={{ color: currentTheme.primary }}>
													${Math.round(totalPrice * 0.18)}
												</span>
											</div>
											<div className="flex justify-between mb-5" style={{ color: currentTheme.text }}>
												<span>Insurance</span>
												<span className="font-medium" style={{ color: currentTheme.primary }}>
													${Math.round(totalPrice * 0.05)}
												</span>
											</div>
											<div className="flex justify-between text-lg font-bold mb-6" style={{ color: currentTheme.text }}>
												<span>Total</span>
												<span style={{ color: currentTheme.primary }}>${Math.round(totalPrice * 1.23)}</span>
											</div>

											<button
												onClick={handleBooking}
												className="w-full py-3 rounded-lg font-medium transition duration-300 cursor-pointer"
												style={{
													backgroundColor: currentTheme.primary,
													color: "#FFFFFF",
												}}
											>
												Proceed to Checkout
											</button>
										</div>
									</>
								) : (
									<div className="text-center py-16">
										<div className="text-5xl mb-4 flex justify-center" style={{ color: `${currentTheme.textLight}50` }}>
											<ShoppingCart size={80} />
										</div>
										<h3 className="text-xl font-medium mb-2" style={{ color: currentTheme.text }}>
											Your cart is empty
										</h3>
										<p className="mb-6" style={{ color: currentTheme.textLight }}>
											Add vehicles to get started
										</p>
										<button
											onClick={() => setShowCart(false)}
											className="px-6 py-3 rounded-lg font-medium transition duration-300 cursor-pointer"
											style={{
												backgroundColor: currentTheme.primary,
												color: "#FFFFFF",
											}}
										>
											Continue Browsing
										</button>
									</div>
								)}
							</div>
						</motion.div>
					</>
				)}
			</AnimatePresence>

			<AnimatePresence>
				{modalOpen && selectedVehicle && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setModalOpen(false)}
							className="fixed inset-0 z-40 backdrop-blur-md"
							style={{
								backgroundColor: isDarkMode ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.2)",
							}}
						></motion.div>

						<motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} transition={{ duration: 0.3 }} className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-11/12 max-w-2xl z-50 rounded-xl shadow-xl overflow-hidden" style={{ backgroundColor: currentTheme.card }}>
							<button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 z-10 hover:opacity-70 transition-opacity cursor-pointer" style={{ color: "#FFFFFF" }}>
								<X size={24} />
							</button>

							<div className="relative h-72">
								<img src={selectedVehicle.imageUrl || "/placeholder.svg"} alt={selectedVehicle.name} className="w-full h-full object-cover" />
								{selectedVehicle.discount > 0 && (
									<div
										className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-sm font-medium"
										style={{
											backgroundColor: currentTheme.secondary,
											color: "#FFFFFF",
										}}
									>
										{selectedVehicle.discount}% OFF
									</div>
								)}
							</div>

							<div className="p-6">
								<div className="flex justify-between items-start">
									<h2 className="text-2xl font-bold" style={{ color: currentTheme.text }}>
										{selectedVehicle.name}
									</h2>
									<div className="flex items-center">
										<div className="flex">
											{[...Array(5)].map((_, i) => (
												<Star key={i} size={16} fill={i < Math.floor(selectedVehicle.rating) ? "#FFD700" : "none"} color={i < Math.floor(selectedVehicle.rating) ? "#FFD700" : currentTheme.textLight} />
											))}
										</div>
										<span className="ml-2" style={{ color: currentTheme.textLight }}>
											{selectedVehicle.rating} ({selectedVehicle.reviews} reviews)
										</span>
									</div>
								</div>

								<div className="mt-6 grid grid-cols-2 gap-5">
									<div>
										<h3 className="text-sm mb-1" style={{ color: currentTheme.textLight }}>
											Category
										</h3>
										<p className="font-medium" style={{ color: currentTheme.text }}>
											{selectedVehicle.category}
										</p>
									</div>
									<div>
										<h3 className="text-sm mb-1" style={{ color: currentTheme.textLight }}>
											Fuel Type
										</h3>
										<p className="font-medium" style={{ color: currentTheme.text }}>
											{selectedVehicle.fuelType}
										</p>
									</div>
									<div>
										<h3 className="text-sm mb-1" style={{ color: currentTheme.textLight }}>
											Transmission
										</h3>
										<p className="font-medium" style={{ color: currentTheme.text }}>
											{selectedVehicle.transmission}
										</p>
									</div>
									<div>
										<h3 className="text-sm mb-1" style={{ color: currentTheme.textLight }}>
											Seating Capacity
										</h3>
										<p className="font-medium" style={{ color: currentTheme.text }}>
											{selectedVehicle.seatingCapacity} persons
										</p>
									</div>
									<div>
										<h3 className="text-sm mb-1" style={{ color: currentTheme.textLight }}>
											Location
										</h3>
										<p className="font-medium" style={{ color: currentTheme.text }}>
											{selectedVehicle.location}
										</p>
									</div>
									<div>
										<h3 className="text-sm mb-1" style={{ color: currentTheme.textLight }}>
											Availability
										</h3>
										<p
											className="font-medium"
											style={{
												color: selectedVehicle.availability ? currentTheme.accent : currentTheme.secondary,
											}}
										>
											{selectedVehicle.availability ? "Available" : "Not Available"}
										</p>
									</div>
								</div>

								<div className="mt-8 pt-5 border-t" style={{ borderColor: currentTheme.border }}>
									<div className="flex justify-between items-center">
										<div>
											{selectedVehicle.discount > 0 ? (
												<div className="flex items-center">
													<span className="text-2xl font-bold" style={{ color: currentTheme.primary }}>
														${Math.round(selectedVehicle.pricePerDay * (1 - selectedVehicle.discount / 100))}
													</span>
													<span className="ml-1" style={{ color: currentTheme.textLight }}>
														/day
													</span>
													<span className="ml-2 text-sm line-through" style={{ color: currentTheme.textLight }}>
														${selectedVehicle.pricePerDay}
													</span>
												</div>
											) : (
												<div className="flex items-center">
													<span className="text-2xl font-bold" style={{ color: currentTheme.primary }}>
														${selectedVehicle.pricePerDay}
													</span>
													<span className="ml-1" style={{ color: currentTheme.textLight }}>
														/day
													</span>
												</div>
											)}
										</div>

										<div className="flex space-x-3">
											<button
												onClick={() => toggleWishlist(selectedVehicle.id)}
												className="p-2.5 rounded-lg border cursor-pointer"
												style={{
													borderColor: wishlist.includes(selectedVehicle.id) ? currentTheme.secondary : currentTheme.border,
													color: wishlist.includes(selectedVehicle.id) ? currentTheme.secondary : currentTheme.text,
												}}
											>
												<Heart size={20} fill={wishlist.includes(selectedVehicle.id) ? "currentColor" : "none"} />
											</button>

											<button
												onClick={() => {
													if (selectedVehicle.availability) {
														addToCart(selectedVehicle);
														setModalOpen(false);
														setShowCart(true);
													}
												}}
												disabled={!selectedVehicle.availability}
												className="px-6 py-2.5 rounded-lg font-medium transition duration-300 cursor-pointer"
												style={{
													backgroundColor: selectedVehicle.availability ? currentTheme.primary : `${currentTheme.textLight}50`,
													color: selectedVehicle.availability ? "#FFFFFF" : currentTheme.textLight,
													cursor: selectedVehicle.availability ? "pointer" : "not-allowed",
												}}
											>
												Book Now
											</button>
										</div>
									</div>
								</div>
							</div>
						</motion.div>
					</>
				)}
			</AnimatePresence>

			{/* Footer */}
			<footer
				className="pt-16 pb-8"
				style={{
					backgroundColor: isDarkMode ? "#1A1A2E" : "#2D3748",
					color: "#FFFFFF",
				}}
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-10">
						<div>
							<div className="flex items-center mb-5">
								<div className="w-10 h-10 rounded-lg mr-3 flex items-center justify-center" style={{ backgroundColor: currentTheme.primary }}>
									<Car size={24} color="#FFF" />
								</div>
								<h3 className="text-2xl font-bold">CarGo</h3>
							</div>
							<p className="text-gray-400 leading-relaxed mb-6">Your trusted partner for all your vehicle rental needs. Affordable, reliable, and convenient service across the USA.</p>
							<div className="flex space-x-4">
								{["Facebook", "Twitter", "Instagram", "LinkedIn"].map((platform) => (
									<a
										key={platform}
										href={platform === "Facebook" ? "https://www.facebook.com/" : platform === "Twitter" ? "https://twitter.com/" : platform === "Instagram" ? "https://www.instagram.com/" : "https://www.linkedin.com/"}
										target="_blank"
										rel="noopener noreferrer"
										className="w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200"
										style={{
											backgroundColor: `${currentTheme.primary}30`,
											color: currentTheme.primary,
										}}
										aria-label={platform}
									>
										{platform === "Facebook" && (
											<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 320 512">
												<path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.8-71.5c                          16.8 0 31.3 .7 35.6 1v-84.8l-62.2-2.2c-69.1 0-89.9 42.9-89.9 104.9v88.2H80v97.8H152.3z" />
											</svg>
										)}
										{platform === "Twitter" && (
											<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 512 512">
												<path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
											</svg>
										)}
										{platform === "Instagram" && (
											<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 448 512">
												<path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 224.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
											</svg>
										)}
										{platform === "LinkedIn" && (
											<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="   white" viewBox="0 0 448 512">
												<path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
											</svg>
										)}
									</a>
								))}
							</div>
						</div>
						<div>
							<h3 className="text-lg font-medium mb-5">Contact Us</h3>
							<ul className="space-y-4">
								<li className="flex items-start">
									<MapPin className="text-gray-400 mr-3 mt-1 flex-shrink-0" size={18} />
									<span className="text-gray-400">
										123 Drive Avenue, Downtown
										<br />
										New York, NY 10001
									</span>
								</li>
								<li className="flex items-center">
									<svg xmlns="http://www.w3.org/2000/svg" className="text-gray-400 mr-3 flex-shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
										<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
									</svg>
									<span className="text-gray-400">+1 (555) 123-4567</span>
								</li>
								<li className="flex items-center">
									<svg xmlns="http://www.w3.org/2000/svg" className="text-gray-400 mr-3 flex-shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
										<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
										<polyline points="22,6 12,13 2,6"></polyline>
									</svg>
									<span className="text-gray-400">support@cargo.com</span>
								</li>
							</ul>
						</div>

						<div>
							<h3 className="text-lg font-medium mb-5">Newsletter</h3>
							<p className="text-gray-400 mb-4">Subscribe to our newsletter for exclusive offers and updates</p>
							<form
								className="mb-4"
								onSubmit={(e) => {
									e.preventDefault();
									const form = e.currentTarget;
									const email = new FormData(form).get("email") as string;
									if (email) {
										showNotificationMessage(`Thank you for subscribing! You'll receive updates at ${email}`);
										form.reset();
									} else {
										showNotificationMessage("Please enter your email address");
									}
								}}
							>
								<div className="flex flex-col space-y-3">
									<input
										type="email"
										name="email"
										placeholder="Your email address"
										className="px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-opacity-50"
										style={
											{
												"--tw-ring-color": currentTheme.primary,
											} as React.CSSProperties
										}
										required
									/>
									<button
										type="submit"
										className="px-4 py-3 rounded-lg font-medium transition duration-300 cursor-pointer"
										style={{
											backgroundColor: currentTheme.primary,
											color: "#FFFFFF",
										}}
									>
										Subscribe
									</button>
								</div>
							</form>
							<p className="text-xs text-gray-500">By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.</p>
						</div>
					</div>
					<div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
						<div className="text-gray-400 text-sm order-2 md:order-1 mt-4 md:mt-0">© {new Date().getFullYear()} CarGo. All rights reserved.</div>
					</div>

					<div className="flex justify-center mt-8">
						<button
							onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
							className="flex items-center justify-center p-2 rounded-full transition-colors duration-200 cursor-pointer"
							style={{
								backgroundColor: `${currentTheme.primary}30`,
								color: currentTheme.primary,
							}}
							aria-label="Back to top"
						>
							<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
							</svg>
						</button>
					</div>
				</div>
			</footer>
		</div>
	);
}
