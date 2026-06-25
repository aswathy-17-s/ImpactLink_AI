import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { 
  Search, 
  Plus, 
  MapPin, 
  Star, 
  ShoppingBag, 
  Tag, 
  Filter, 
  X, 
  MessageCircle, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { exchanges } from "../../data/sampleData";
import { toast } from "sonner@2.0.3";

export function ExchangesPageFull() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [showListingModal, setShowListingModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showContactModal, setShowContactModal] = useState(false);

  const categories = ["All", "Books", "Electronics", "Lab Equipment", "Notes", "Stationery"];
  const transactionTypes = ["All", "Buy", "Sell", "Rent"];

  const filteredExchanges = exchanges.filter((exchange) => {
    const matchesSearch = exchange.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         exchange.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || exchange.category === selectedCategory;
    const matchesType = selectedType === "All" || exchange.transactionType === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  const handleContact = (item: any) => {
    setSelectedItem(item);
    setShowContactModal(true);
  };

  const handleRent = (item: any) => {
    toast.success(`Request sent to rent ${item.itemName}!`, {
      description: `The owner (${item.user}) will get back to you soon.`
    });
  };

  const handleListItem = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Item listed successfully!", {
      description: "Your listing will be visible to other students after a quick review."
    });
    setShowListingModal(false);
  };

  return (
    <div className="p-8 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-2 dark:text-white bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Academic Marketplace
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Reuse, Recycle, and Resell for a greener campus.</p>
        </div>
        <Button 
          onClick={() => setShowListingModal(true)}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-2xl px-8 py-6 text-lg font-bold shadow-lg transition-transform active:scale-95"
        >
          <Plus className="w-6 h-6 mr-2" />
          List Your Item
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 mb-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What are you looking for today? (e.g. Organic Chem Lab Coat)"
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 dark:border-gray-700 dark:bg-gray-900/50 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all shadow-inner"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 ml-1">Category</label>
              <div className="flex gap-2">
                {categories.slice(0, 4).map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      selectedCategory === category
                        ? "bg-green-500 text-white shadow-md"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 ml-1">Type</label>
              <div className="flex gap-2">
                {transactionTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      selectedType === type
                        ? "bg-purple-500 text-white shadow-md"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Items grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredExchanges.map((exchange, index) => (
          <motion.div
            key={exchange.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group"
          >
            <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-700 flex flex-col h-full relative">
              {/* Item image */}
              <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-700">
                <img
                  src={exchange.image}
                  alt={exchange.itemName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                   <p className="text-white text-xs line-clamp-2">{exchange.description}</p>
                </div>
                
                {/* Transaction type badge */}
                <div className="absolute top-4 left-4">
                  <Badge className={`${
                    exchange.transactionType === "Sell" 
                      ? "bg-green-500" 
                      : exchange.transactionType === "Rent"
                      ? "bg-purple-500"
                      : "bg-blue-500"
                  } text-white shadow-xl border-none font-bold px-3 py-1`}>
                    {exchange.transactionType}
                  </Badge>
                </div>
                
                {/* Condition badge */}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/95 text-gray-800 border-none font-bold shadow-lg">
                    {exchange.condition}
                  </Badge>
                </div>
              </div>

              {/* Item details */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-xl dark:text-white line-clamp-1 group-hover:text-green-600 transition-colors">
                    {exchange.itemName}
                  </h3>
                  <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/30 px-2 py-1 rounded-lg">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-bold text-yellow-700 dark:text-yellow-400">{exchange.rating}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ₹{exchange.price}
                    </span>
                    {exchange.transactionType === "Rent" && (
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        /{exchange.rentPeriod}
                      </span>
                    )}
                    {exchange.originalPrice > 0 && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{exchange.originalPrice}
                      </span>
                    )}
                  </div>
                  {exchange.originalPrice > 0 && (
                    <div className="mt-1">
                      <span className="text-[10px] font-bold uppercase bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 px-2 py-0.5 rounded">
                        {Math.round(((exchange.originalPrice - exchange.price) / exchange.originalPrice) * 100)}% Saving
                      </span>
                    </div>
                  )}
                </div>

                {/* Seller info */}
                <div className="flex items-center gap-3 mb-6 p-3 bg-gray-50 dark:bg-gray-900/40 rounded-2xl border border-gray-100 dark:border-gray-700">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white font-bold shadow-md">
                    {exchange.userAvatar}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-bold dark:text-white truncate">{exchange.user}</p>
                    <div className="flex items-center gap-1 text-[10px] text-gray-500 dark:text-gray-400 font-medium">
                      <MapPin className="w-3 h-3 text-red-400" />
                      <span className="truncate">{exchange.location}</span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="mt-auto flex gap-2">
                  {exchange.transactionType === "Rent" ? (
                    <Button 
                      onClick={() => handleRent(exchange)}
                      className="flex-1 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-bold shadow-lg shadow-purple-200 dark:shadow-none transition-transform active:scale-95"
                    >
                      Rent Now
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => handleContact(exchange)}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold shadow-lg shadow-green-200 dark:shadow-none transition-transform active:scale-95"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat with {exchange.user.split(' ')[0]}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty state */}
      {filteredExchanges.length === 0 && (
        <div className="text-center py-24 bg-white dark:bg-gray-800 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-gray-300" />
          </div>
          <h3 className="text-2xl font-bold mb-2 dark:text-white">No items found</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
            We couldn't find anything matching your search. Why not list your own items for others?
          </p>
          <Button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
              setSelectedType("All");
            }}
            variant="outline"
            className="rounded-xl border-green-200 text-green-600"
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Listing Modal */}
      <AnimatePresence>
        {showListingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowListingModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
                <h2 className="text-2xl font-bold dark:text-white">List Your Item</h2>
                <button onClick={() => setShowListingModal(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>
              <form onSubmit={handleListItem} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-600 dark:text-gray-400">Item Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white" placeholder="e.g. Mechanical Engineering Textbook" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-600 dark:text-gray-400">Price (₹)</label>
                    <input required type="number" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white" placeholder="0.00" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-600 dark:text-gray-400">Category</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white">
                      {categories.filter(c => c !== "All").map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-600 dark:text-gray-400">Description</label>
                  <textarea rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white" placeholder="Tell us more about the item's condition..."></textarea>
                </div>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center gap-3">
                   <CheckCircle2 className="w-5 h-5 text-green-600" />
                   <p className="text-xs text-green-700 dark:text-green-400">By listing, you agree to our academic integrity guidelines.</p>
                </div>
                <Button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white rounded-xl py-6 font-bold text-lg">
                  Submit Listing
                </Button>
              </form>
            </motion.div>
          </div>
        )}

        {showContactModal && selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContactModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 overflow-hidden"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-xl">
                  {selectedItem.userAvatar}
                </div>
                <h3 className="text-2xl font-bold dark:text-white mb-1">Chat with {selectedItem.user}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">About: {selectedItem.itemName}</p>
                
                <div className="w-full space-y-3 mb-8 text-left">
                  <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-500" />
                    <p className="text-xs text-gray-600 dark:text-gray-400">Always meet in a public campus location for safety.</p>
                  </div>
                  <textarea 
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white text-sm"
                    placeholder={`Hi ${selectedItem.user.split(' ')[0]}, I'm interested in the ${selectedItem.itemName}...`}
                    rows={4}
                  ></textarea>
                </div>

                <div className="flex gap-3 w-full">
                   <Button variant="outline" onClick={() => setShowContactModal(false)} className="flex-1 rounded-xl">Cancel</Button>
                   <Button onClick={() => {
                     toast.success("Message sent!");
                     setShowContactModal(false);
                   }} className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-xl">Send Message</Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
