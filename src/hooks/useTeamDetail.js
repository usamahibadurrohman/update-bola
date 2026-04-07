// src/hooks/useTeamDetail.js -II

import { useState, useEffect } from "react";
export const useTeamDetail = (namaKlub) => {
  const [bio, setBio] = useState("");
  const [loadingBio, setLoadingBio] = useState(false);

  useEffect(() => {
    if (!namaKlub) {
      setBio("");
      return;
    }
    const cariBioWiki = async () => {
      setLoadingBio(true);
      try {
        const url = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=true&format=json&origin=*&titles=${namaKlub}`;
        const response = await fetch(url);
        const data = await response.json();

        const pages = data.query.pages;
        const halamanPertama = Object.values(pages)[0];

        if (
          halamanPertama &&
          halamanPertama.extract &&
          !halamanPertama.missing
        ) {
          const textBersih = halamanPertama.extract.replace(/<[^>]+>/g, "");
          setBio(textBersih);
        } else {
          setBio("Deskripsi Belum tersedia untuk klub  ini dari Wikipedia");
        }
      } catch (e) {
        console.log("Gagal Mengambil Bio : " + e);
        setBio("Terjadi keasalahan saat membuat data");
      } finally {
        setLoadingBio(false);
      }
    };
    cariBioWiki();
  }, [namaKlub]);
  return { bio, loadingBio };
};
