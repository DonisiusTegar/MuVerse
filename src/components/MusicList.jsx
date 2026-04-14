import {
  ScrollView,
  View,
  StyleSheet,
  Text,
  ImageBackground,
  Image,
} from "react-native";
import { colors } from "../../assets/theme";
import { Clock, MessageCircle, Bookmark } from "lucide-react-native";

export default function MusicList({ styles }) {
  return (
    <View style={styles.listBlog}>
      
      {/* 🎧 HORIZONTAL PLAYLIST */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 15, paddingHorizontal: 20 }}
      >
        {/* CARD */}
        <View style={itemHorizontal.cardItem}>
          <ImageBackground
            style={itemHorizontal.cardImage}
            imageStyle={{ borderRadius: 16 }}
            source={{
              uri: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
            }}
          >
            <View style={itemHorizontal.overlay} />

            <View style={itemHorizontal.cardContent}>
              <View style={itemHorizontal.cardInfo}>
                <Text style={itemHorizontal.cardTitle}>Midnight City</Text>
                <Text style={itemHorizontal.cardText}>M83</Text>
              </View>

              <View style={itemHorizontal.cardIcon}>
                <Bookmark color={colors.white()} size={18} />
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* CARD */}
        <View style={itemHorizontal.cardItem}>
          <ImageBackground
            style={itemHorizontal.cardImage}
            imageStyle={{ borderRadius: 16 }}
            source={{
              uri: "https://images.unsplash.com/photo-1494232410401-ad00d5433cfa",
            }}
          >
            <View style={itemHorizontal.overlay} />

            <View style={itemHorizontal.cardContent}>
              <View style={itemHorizontal.cardInfo}>
                <Text style={itemHorizontal.cardTitle}>Blinding Lights</Text>
                <Text style={itemHorizontal.cardText}>The Weeknd</Text>
              </View>

              <View style={itemHorizontal.cardIcon}>
                <Bookmark color={colors.white()} size={18} />
              </View>
            </View>
          </ImageBackground>
        </View>
      </ScrollView>

      {/* 🎵 VERTICAL SONG LIST */}
      <View style={itemVertical.listCard}>
        
        <View style={itemVertical.cardItem}>
          <Image
            style={itemVertical.cardImage}
            source={{
              uri: "https://images.unsplash.com/photo-1445375011782-2384686778a0",
            }}
          />

          <View style={itemVertical.cardContent}>
            <Text style={itemVertical.cardCategory}>Pop</Text>
            <Text style={itemVertical.cardTitle}>Midnight City</Text>

            <View style={itemVertical.cardInfo}>
              <Clock size={12} color={colors.textSecondary} />
              <Text style={itemVertical.cardText}>4:03</Text>

              <MessageCircle size={12} color={colors.textSecondary} />
              <Text style={itemVertical.cardText}>120</Text>
            </View>
          </View>

          <Bookmark color={colors.accent} size={18} />
        </View>

        <View style={itemVertical.cardItem}>
          <Image
            style={itemVertical.cardImage}
            source={{
              uri: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
            }}
          />

          <View style={itemVertical.cardContent}>
            <Text style={itemVertical.cardCategory}>Synthwave</Text>
            <Text style={itemVertical.cardTitle}>Blinding Lights</Text>

            <View style={itemVertical.cardInfo}>
              <Clock size={12} color={colors.textSecondary} />
              <Text style={itemVertical.cardText}>3:20</Text>

              <MessageCircle size={12} color={colors.textSecondary} />
              <Text style={itemVertical.cardText}>220</Text>
            </View>
          </View>

          <Bookmark color={colors.accent} size={18} />
        </View>

      </View>
    </View>
  );
}

const itemVertical = StyleSheet.create({
  listCard: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 14,
  },

  cardItem: {
    backgroundColor: colors.card,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 14,
    gap: 10,
  },

  cardCategory: {
    color: colors.accent,
    fontSize: 10,
    fontFamily: "Inter-Medium",
  },

  cardTitle: {
    fontSize: 15,
    fontFamily: "Inter-SemiBold",
    color: colors.textPrimary,
  },

  cardText: {
    fontSize: 11,
    fontFamily: "Inter-Regular",
    color: colors.textSecondary,
  },

  cardImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },

  cardInfo: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },

  cardContent: {
    flex: 1,
    gap: 4,
  },
});

const itemHorizontal = StyleSheet.create({
  cardItem: {
    width: 260,
  },

  cardImage: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    overflow: "hidden",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    flex: 1,
  },

  cardInfo: {
    justifyContent: "flex-end",
    gap: 6,
    maxWidth: "65%",
  },

  cardTitle: {
    fontFamily: "Jakarta-Bold",
    fontSize: 15,
    color: colors.white(),
  },

  cardText: {
    fontSize: 11,
    color: colors.white(0.8),
    fontFamily: "Inter-Regular",
  },

  cardIcon: {
    backgroundColor: colors.black(0.4),
    padding: 6,
    borderRadius: 8,
  },
});