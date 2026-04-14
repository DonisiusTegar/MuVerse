import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  StatusBar,
  ImageBackground,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Bookmark } from 'lucide-react-native';
import { colors, fontType } from './assets/theme';
import { useFonts } from 'expo-font';

export default function App() {
  const [fontsLoaded] = useFonts({
    ...fontType,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* 🔥 HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>MuVerse</Text>
        <Bell color={colors.accent} size={22} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* 🎧 TRENDING */}
        <Text style={styles.section}>Trending</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 15, paddingHorizontal: 20 }}
        >
          <ImageBackground
            style={styles.cardHorizontal}
            imageStyle={{ borderRadius: 16 }}
            source={{
              uri: 'https://i.pinimg.com/736x/9f/db/11/9fdb11021ef5d12b91914464e5cdb851.jpg',
            }}
          >
            <View style={styles.overlay} />
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.songTitleWhite}>Raindance(feat.Tems)</Text>
                <Text style={styles.artistWhite}>Dave, Tems</Text>
              </View>
              <Bookmark color="white" size={18} />
            </View>
          </ImageBackground>

          <ImageBackground
            style={styles.cardHorizontal}
            imageStyle={{ borderRadius: 16 }}
            source={{
              uri: 'https://i.pinimg.com/736x/a0/1f/90/a01f90ccd4f7244337929291050e68d4.jpg',
            }}
          >
            <View style={styles.overlay} />
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.songTitleWhite}>APT.</Text>
                <Text style={styles.artistWhite}>ROSÉ, Bruno Mars </Text>
              </View>
              <Bookmark color="white" size={18} />
            </View>
          </ImageBackground>
          
          <ImageBackground
            style={styles.cardHorizontal}
            imageStyle={{ borderRadius: 16 }}
            source={{
              uri: 'https://i.pinimg.com/1200x/0e/dc/fd/0edcfdd45d9db917efdf9a3a8b1e39c1.jpg',
            }}
          >
            <View style={styles.overlay} />
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.songTitleWhite}>Just The Way You Are</Text>
                <Text style={styles.artistWhite}>Bruno Mars</Text>
              </View>
              <Bookmark color="white" size={18} />
            </View>
          </ImageBackground>

          <ImageBackground
            style={styles.cardHorizontal}
            imageStyle={{ borderRadius: 16 }}
            source={{
              uri: 'https://i.pinimg.com/736x/69/73/a6/6973a634be1d2ba86020113797763186.jpg',
            }}
          >
            <View style={styles.overlay} />
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.songTitleWhite}>Last Forever</Text>
                <Text style={styles.artistWhite}>LANY</Text>
              </View>
              <Bookmark color="white" size={18} />
            </View>
          </ImageBackground>

        </ScrollView>

        {/* 🎵 FOR YOU */}
        <Text style={styles.section}>For You</Text>

        <View style={styles.cardVertical}>
          <Image
            source={{
              uri: 'https://i.pinimg.com/736x/62/95/67/6295672c804d3b453e67b5fe1efd3780.jpg',
            }}
            style={styles.image}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.songTitle}>Esa</Text>
            <Text style={styles.artist}>510</Text>
          </View>
        </View>

        <View style={styles.cardVertical}>
          <Image
            source={{
              uri: 'https://i.pinimg.com/736x/44/15/ae/4415ae4b0e12ed6dc3cca91ebae5fbad.jpg',
            }}
            style={styles.image}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.songTitle}>Memori Baik</Text>
            <Text style={styles.artist}>Sheila On 7</Text>
          </View>
        </View>

        <View style={styles.cardVertical}>
          <Image
            source={{
              uri: 'https://i.pinimg.com/736x/7e/56/1c/7e561cb5edb5f8e732d21e2d661eac6d.jpg',
            }}
            style={styles.image}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.songTitle}>Penyangkalan</Text>
            <Text style={styles.artist}>For Revenge</Text>
          </View>
        </View>

        <View style={styles.cardVertical}>
          <Image
            source={{
              uri: 'https://i.pinimg.com/1200x/6e/60/c1/6e60c1b86af8facfe964189d40bfb067.jpg',
            }}
            style={styles.image}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.songTitle}>XXL</Text>
            <Text style={styles.artist}>LANY</Text>
          </View>
        </View>

      </ScrollView>

      {/* 🎵 MINI PLAYER */}
      <View style={styles.player}>
        <View>
          <Text style={styles.playerTitle}>Collapsed</Text>
          <Text style={styles.playerArtist}>510</Text>
        </View>
        <Text style={styles.playButton}>▶</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  logo: {
    fontFamily: 'Jakarta-ExtraBold',
    fontSize: 26,
    color: colors.primary,
  },

  section: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: colors.textPrimary,
    marginTop: 20,
    marginBottom: 10,
    marginHorizontal: 20,
  },

  /* 🔥 HORIZONTAL */
  cardHorizontal: {
    width: 260,
    height: 170,
    borderRadius: 16,
    justifyContent: 'flex-end',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 16,
  },

  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
  },

  songTitleWhite: {
    color: 'white',
    fontFamily: 'Jakarta-Bold',
    fontSize: 14,
  },

  artistWhite: {
    color: 'rgba(255,255,255,0.7)',
    fontFamily: 'Inter-Regular',
    fontSize: 11,
  },

  /* 🎵 VERTICAL */
  cardVertical: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 14,
    padding: 10,
    gap: 10,
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },

  songTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: colors.textPrimary,
  },

  artist: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: colors.textSecondary,
  },

  /* 🎧 PLAYER */
  player: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    right: 15,
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  playerTitle: {
    fontFamily: 'Inter-SemiBold',
    color: colors.textPrimary,
  },

  playerArtist: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: colors.textSecondary,
  },

  playButton: {
    fontSize: 18,
    color: colors.accent,
  },
});