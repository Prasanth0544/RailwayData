package defpackage;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteException;
import android.text.TextUtils;
import android.util.LruCache;
import com.google.firebase.crashlytics.FirebaseCrashlytics;
import com.google.firebase.crashlytics.internal.metadata.UserMetadata;
import com.whereismytrain.commonandroidutils.AppUtils;
import com.whereismytrain.commonandroidutils.sqliteAssetHelper.SQLiteAssetHelper;
import com.whereismytrain.schedulelib.Station;
import java.io.BufferedInputStream;
import java.io.BufferedReader;
import java.io.DataInputStream;
import java.io.EOFException;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.lang.ref.WeakReference;
import java.nio.charset.StandardCharsets;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.zip.ZipFile;
import okhttp3.HttpUrl;

/* JADX INFO: compiled from: PG */
/* JADX INFO: loaded from: classes2.dex */
@Deprecated
public final class lxh extends SQLiteAssetHelper {
    public static lxh a;
    public static LinkedHashMap b = new LinkedHashMap();
    private static int k = 188;
    public SQLiteDatabase e;
    public LinkedHashMap f;
    public HashSet g;
    public final WeakReference h;
    public final HashMap i;
    public final LruCache j;
    private final Context l;
    private final FirebaseCrashlytics m;

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    private lxh(Context context) {
        super(context, "whereismytrain.db", 188);
        this.f = new LinkedHashMap();
        this.g = new HashSet();
        this.m = FirebaseCrashlytics.getInstance();
        this.i = new HashMap();
        this.h = new WeakReference(context);
        new Date().getTime();
        this.l = context;
        this.e = getReadableDatabase();
        this.j = new LruCache(30);
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public static boolean B(String str) {
        return (str == null || str.equals(HttpUrl.FRAGMENT_ENCODE_SET)) ? false : true;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    private final SQLiteDatabase D(SQLiteDatabase sQLiteDatabase) {
        int i = k;
        if (i < 188) {
            sQLiteDatabase.setVersion(i);
            this.d = this.c;
            close();
            try {
                sQLiteDatabase = super.getWritableDatabase();
            } catch (SQLiteException e) {
                kua.a(e);
            }
            k = 188;
            WeakReference weakReference = this.h;
            jca.bn((Context) weakReference.get(), evb.a(this.l).getLanguage());
            jca.bm((Context) weakReference.get());
        }
        return sQLiteDatabase;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    private static lwn E(int i) {
        if (i == 0) {
            return null;
        }
        return new lwn(i & 127, (i >>> 7) & 15, (i >>> 11) & 31);
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    private static lwp F(ArrayList arrayList, lwy lwyVar) {
        ArrayList arrayList2 = new ArrayList();
        lwp lwpVar = new lwp(arrayList2);
        lww lwwVar = new lww((short) -1, "XXX", 0, false, 0.0d, 0, 0, 1, 0, 0, HttpUrl.FRAGMENT_ENCODE_SET);
        int size = arrayList.size();
        int i = 0;
        while (i < size) {
            lww lwwVar2 = new lww((lww) arrayList.get(i));
            int i2 = (lwwVar2.e + lwyVar.e) % 1440;
            lwwVar2.e = i2;
            if (i2 < lwwVar.e) {
                lwwVar2.j = lwwVar.j + 1;
            } else {
                lwwVar2.j = lwwVar.j;
            }
            arrayList2.add(lwwVar2);
            i++;
            lwwVar = lwwVar2;
        }
        lwpVar.b = lwyVar.c;
        lwn lwnVar = new lwn(new Date());
        lwn lwnVar2 = lwyVar.a;
        if (lwnVar2 != null && lwnVar2.a(lwnVar) >= 0) {
            lwpVar.c = lwnVar2;
        }
        lwpVar.d = lwyVar.b;
        lwpVar.e = lwyVar.g;
        return lwpVar;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    /* JADX DEBUG: Failed to insert an additional move for type inference into block B:150:0x01d2 */
    /* JADX DEBUG: Multi-variable search result rejected for r30v1, resolved type: boolean */
    /* JADX DEBUG: Multi-variable search result rejected for r30v2, resolved type: boolean */
    /* JADX DEBUG: Multi-variable search result rejected for r30v3, resolved type: boolean */
    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Removed duplicated region for block: B:102:0x028f A[Catch: all -> 0x02b1, TryCatch #8 {all -> 0x02b1, blocks: (B:100:0x0286, B:102:0x028f, B:107:0x029a, B:62:0x01c1, B:64:0x01c5, B:65:0x01c7, B:69:0x01d2, B:70:0x01ee, B:72:0x0202, B:75:0x021d, B:76:0x0225, B:78:0x022b), top: B:132:0x0016 }] */
    /* JADX WARN: Removed duplicated region for block: B:107:0x029a A[Catch: all -> 0x02b1, TRY_LEAVE, TryCatch #8 {all -> 0x02b1, blocks: (B:100:0x0286, B:102:0x028f, B:107:0x029a, B:62:0x01c1, B:64:0x01c5, B:65:0x01c7, B:69:0x01d2, B:70:0x01ee, B:72:0x0202, B:75:0x021d, B:76:0x0225, B:78:0x022b), top: B:132:0x0016 }] */
    /* JADX WARN: Removed duplicated region for block: B:135:0x010c A[EXC_TOP_SPLITTER, SYNTHETIC] */
    /* JADX WARN: Removed duplicated region for block: B:40:0x00ec A[Catch: all -> 0x010a, IOException -> 0x0276, EOFException -> 0x0278, TryCatch #4 {all -> 0x010a, blocks: (B:36:0x00e1, B:40:0x00ec, B:42:0x00f8, B:43:0x0100, B:55:0x016c), top: B:128:0x00e1 }] */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
    */
    private final void G(DataInputStream dataInputStream, HashSet hashSet, LinkedHashMap linkedHashMap, boolean z) throws Throwable {
        DataInputStream dataInputStream2;
        Throwable th;
        String str;
        String str2;
        int i;
        int i2;
        lwy lwyVar;
        Integer numValueOf;
        int i3;
        Locale locale;
        ArrayList arrayList;
        String str3 = "reached finally in tdb";
        String str4 = "%05d";
        this.m.log("loadRouteSegmentsFromStream");
        LinkedHashMap linkedHashMap2 = new LinkedHashMap();
        try {
            try {
                try {
                    int size = hashSet.size();
                    int i4 = 0;
                    while (i4 != size) {
                        int i5 = dataInputStream.readInt();
                        int i6 = 1;
                        try {
                            try {
                                short s = dataInputStream.readShort();
                                short s2 = dataInputStream.readShort();
                                int unsignedByte = dataInputStream.readUnsignedByte();
                                int i7 = dataInputStream.readInt();
                                lwn lwnVarE = E(s);
                                lwn lwnVarE2 = E(s2);
                                int i8 = i7 >>> 11;
                                int i9 = i7 & 2047;
                                int unsignedByte2 = dataInputStream.readUnsignedByte();
                                if (unsignedByte2 != 0) {
                                    ArrayList arrayList2 = new ArrayList();
                                    int i10 = 0;
                                    i2 = 0;
                                    while (i10 < unsignedByte2) {
                                        try {
                                            int i11 = dataInputStream.readInt();
                                            Locale locale2 = Locale.ENGLISH;
                                            int i12 = i9;
                                            Object[] objArr = new Object[i6];
                                            objArr[0] = Integer.valueOf(i11);
                                            i = size;
                                            try {
                                                arrayList2.add(new lwx(String.format(locale2, str4, objArr), (String) this.f.get(Short.valueOf(dataInputStream.readShort())), (String) this.f.get(Short.valueOf(dataInputStream.readShort()))));
                                                i10++;
                                                i9 = i12;
                                                size = i;
                                                i6 = 1;
                                            } catch (IOException e) {
                                                e = e;
                                                kua.a(e);
                                                lwyVar = null;
                                                numValueOf = Integer.valueOf(i5);
                                                LinkedHashMap linkedHashMap3 = (LinkedHashMap) linkedHashMap2.get(numValueOf);
                                                i3 = lwyVar.d;
                                                if (!hashSet.contains(numValueOf)) {
                                                }
                                                dataInputStream2 = dataInputStream;
                                                if (i3 == 0) {
                                                }
                                                size = i;
                                            }
                                        } catch (IOException e2) {
                                            e = e2;
                                            i = size;
                                        }
                                    }
                                    arrayList = arrayList2;
                                } else {
                                    i2 = 0;
                                    arrayList = null;
                                }
                                i = size;
                                lwyVar = new lwy(lwnVarE, lwnVarE2, unsignedByte, i8, i9, dataInputStream.readShort(), arrayList);
                            } catch (IOException e3) {
                                e = e3;
                                i = size;
                                i2 = 0;
                            }
                            numValueOf = Integer.valueOf(i5);
                            LinkedHashMap linkedHashMap32 = (LinkedHashMap) linkedHashMap2.get(numValueOf);
                            i3 = lwyVar.d;
                            if (!hashSet.contains(numValueOf) || linkedHashMap32 != null) {
                                dataInputStream2 = dataInputStream;
                                if (i3 == 0) {
                                    Integer numValueOf2 = Integer.valueOf(i3);
                                    LinkedHashMap linkedHashMap4 = (LinkedHashMap) linkedHashMap2.get(numValueOf2);
                                    if (linkedHashMap4 == null) {
                                        linkedHashMap4 = new LinkedHashMap();
                                        linkedHashMap2.put(numValueOf2, linkedHashMap4);
                                    }
                                    linkedHashMap4.put(numValueOf, lwyVar);
                                    hashSet.remove(numValueOf);
                                } else {
                                    try {
                                        locale = Locale.ENGLISH;
                                    } catch (Throwable th2) {
                                        th = th2;
                                    }
                                    try {
                                        Object[] objArr2 = new Object[1];
                                        objArr2[i2] = numValueOf;
                                        String str5 = String.format(locale, str4, objArr2);
                                        int i13 = lwyVar.f;
                                        ArrayList arrayList3 = new ArrayList();
                                        int i14 = i2;
                                        lww lwwVar = new lww((short) -1, "XXX", 0, false, 0.0d, 0, 0, 1, 0, 0, HttpUrl.FRAGMENT_ENCODE_SET);
                                        while (i14 < i13) {
                                            short s3 = dataInputStream2.readShort();
                                            int unsignedShort = dataInputStream2.readUnsignedShort();
                                            LinkedHashMap linkedHashMap5 = linkedHashMap2;
                                            int unsignedShort2 = dataInputStream2.readUnsignedShort();
                                            int unsignedShort3 = dataInputStream2.readUnsignedShort();
                                            short s4 = dataInputStream2.readShort();
                                            short s5 = dataInputStream2.readShort();
                                            String strTrim = HttpUrl.FRAGMENT_ENCODE_SET;
                                            byte b2 = dataInputStream2.readByte();
                                            LinkedHashMap linkedHashMap6 = linkedHashMap32;
                                            char c = (char) dataInputStream2.readByte();
                                            int i15 = i13;
                                            if (c != '!') {
                                                Integer numValueOf3 = Integer.valueOf(b2);
                                                Character chValueOf = Character.valueOf(c);
                                                Object[] objArr3 = new Object[2];
                                                objArr3[i2] = numValueOf3;
                                                objArr3[1] = chValueOf;
                                                strTrim = String.format("%d%c", objArr3).trim();
                                            }
                                            String str6 = strTrim;
                                            int i16 = unsignedShort >> 1;
                                            int i17 = unsignedShort & 1;
                                            int i18 = i4;
                                            String str7 = (String) this.f.get(Short.valueOf(s3));
                                            int i19 = lwwVar.e;
                                            int i20 = (i19 + i16) % 1440;
                                            str2 = str3;
                                            String str8 = str4;
                                            double d = ((double) unsignedShort2) / 100.0d;
                                            if (d == 0.0d) {
                                                d = -1.0d;
                                            }
                                            double d2 = d;
                                            int i21 = unsignedShort3 >>> 1;
                                            int i22 = unsignedShort3 & 1;
                                            try {
                                                int i23 = lwwVar.j;
                                                if (i20 < i19) {
                                                    i23++;
                                                }
                                                lwwVar = new lww(s3, str7, i20, 1 != i17 ? i2 : 1, d2, i21 * 60, i22, i23, s4, s5, str6);
                                                arrayList3.add(lwwVar);
                                                i14++;
                                                str3 = str2;
                                                linkedHashMap2 = linkedHashMap5;
                                                i4 = i18;
                                                str4 = str8;
                                                linkedHashMap32 = linkedHashMap6;
                                                i13 = i15;
                                            } catch (EOFException e4) {
                                                e = e4;
                                                if (!z) {
                                                }
                                                str3 = str2;
                                                dataInputStream2.close();
                                            } catch (IOException e5) {
                                                e = e5;
                                                this.m.log("ioexception");
                                                if (!z) {
                                                }
                                                str3 = str2;
                                                dataInputStream2.close();
                                            }
                                        }
                                        String str9 = str3;
                                        String str10 = str4;
                                        LinkedHashMap linkedHashMap7 = linkedHashMap2;
                                        LinkedHashMap linkedHashMap8 = linkedHashMap32;
                                        int i24 = i4;
                                        Object objValueOf = Integer.valueOf(i5);
                                        if (hashSet.contains(objValueOf)) {
                                            lwp lwpVarF = F(arrayList3, lwyVar);
                                            linkedHashMap.put(str5, lwpVarF);
                                            this.j.put(str5, new lwp(lwpVarF));
                                            hashSet.remove(objValueOf);
                                            i4 = i24 + 1;
                                        } else {
                                            i4 = i24;
                                        }
                                        if (linkedHashMap8 != null) {
                                            for (Map.Entry entry : linkedHashMap8.entrySet()) {
                                                lwy lwyVar2 = (lwy) entry.getValue();
                                                Integer num = (Integer) entry.getKey();
                                                num.intValue();
                                                lwp lwpVarF2 = F(arrayList3, lwyVar2);
                                                Locale locale3 = Locale.ENGLISH;
                                                Object[] objArr4 = new Object[1];
                                                objArr4[i2] = num;
                                                String str11 = str10;
                                                String str12 = String.format(locale3, str11, objArr4);
                                                linkedHashMap.put(str12, lwpVarF2);
                                                this.j.put(str12, new lwp(lwpVarF2));
                                                hashSet.remove(num);
                                                i4++;
                                                str10 = str11;
                                            }
                                        }
                                        str3 = str9;
                                        linkedHashMap2 = linkedHashMap7;
                                        str4 = str10;
                                    } catch (Throwable th3) {
                                        th = th3;
                                        str = str3;
                                        th = th;
                                        try {
                                            dataInputStream2.close();
                                            throw th;
                                        } catch (IOException e6) {
                                            this.m.log(str);
                                            kua.a(e6);
                                            throw th;
                                        }
                                    }
                                }
                            } else if (i3 == 0) {
                                dataInputStream2 = dataInputStream;
                                try {
                                    try {
                                        dataInputStream2.skipBytes(lwyVar.f * 14);
                                    } catch (EOFException e7) {
                                        e = e7;
                                        str2 = str3;
                                        if (!z) {
                                            this.m.setCustomKey("segments_error", String.valueOf(hashSet.iterator().next()));
                                            kua.a(e);
                                        }
                                        str3 = str2;
                                        dataInputStream2.close();
                                    } catch (IOException e8) {
                                        e = e8;
                                        str2 = str3;
                                        this.m.log("ioexception");
                                        if (!z) {
                                            kua.a(e);
                                        }
                                        str3 = str2;
                                        dataInputStream2.close();
                                    }
                                } catch (Throwable th4) {
                                    th = th4;
                                    th = th;
                                    str = str3;
                                    dataInputStream2.close();
                                    throw th;
                                }
                            }
                            size = i;
                        } catch (Throwable th5) {
                            th = th5;
                            dataInputStream2 = dataInputStream;
                            th = th;
                            str = str3;
                            dataInputStream2.close();
                            throw th;
                        }
                    }
                    dataInputStream2 = dataInputStream;
                } catch (EOFException e9) {
                    e = e9;
                    dataInputStream2 = dataInputStream;
                } catch (IOException e10) {
                    e = e10;
                    dataInputStream2 = dataInputStream;
                }
                try {
                    dataInputStream2.close();
                } catch (IOException e11) {
                    this.m.log(str3);
                    kua.a(e11);
                }
            } catch (Throwable th6) {
                th = th6;
                dataInputStream2 = dataInputStream;
            }
        } catch (Throwable th7) {
            th = th7;
            th = th;
            dataInputStream2.close();
            throw th;
        }
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    private static int[] H(String str) {
        if (fzk.af(str)) {
            return null;
        }
        List listD = jql.l(',').d(str.substring(1, str.length() - 1));
        int[] iArr = new int[listD.size()];
        for (int i = 0; i < listD.size(); i++) {
            if (!omc.b(((String) listD.get(i)).trim())) {
                str.getClass();
                jrw.c.B(new lqw("erroneous_conversion_to_array_event", dei.f(new nqh("input_string", str))));
                return null;
            }
            iArr[i] = Integer.parseInt(((String) listD.get(i)).trim());
        }
        return iArr;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public static synchronized lxh f(Context context) {
        if (a == null) {
            lxh lxhVar = new lxh(context);
            a = lxhVar;
            lxhVar.x();
            lxh lxhVar2 = a;
            lxhVar2.f = lxhVar2.v();
            lxh lxhVar3 = a;
            lxhVar3.g = lxhVar3.s();
            new Date().getTime();
            try {
                BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(context.getAssets().open("train_info/index"), StandardCharsets.UTF_8));
                while (true) {
                    String line = bufferedReader.readLine();
                    if (line == null) {
                        break;
                    }
                    String[] strArrSplit = line.split(":");
                    b.put(strArrSplit[1], strArrSplit[0]);
                }
                new Date().getTime();
            } catch (IOException unused) {
            }
            b = b;
        }
        return a;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final void A(HashSet hashSet, HashMap map) {
        if (hashSet.size() == 0) {
            return;
        }
        a.x();
        String strDe = a.de(AppUtils.E(hashSet.size()), "SELECT TI.train_no, TI.train_name, TIL.train_name, TI.train_type, TI.classes ,TI.speed_type, TI.city, TI.ac_type,TI.ladies_special, TI.num_cars FROM train_info AS TI LEFT JOIN train_info_local AS TIL ON TI.train_no = TIL.train_no WHERE TI.train_no IN (", ")");
        String[] strArr = new String[hashSet.size()];
        hashSet.toArray(strArr);
        Cursor cursorRawQuery = this.e.rawQuery(strDe, strArr);
        while (cursorRawQuery.moveToNext()) {
            lxi lxiVar = new lxi();
            int i = 2;
            if (!B(cursorRawQuery.getString(2))) {
                i = 1;
            }
            lxiVar.a = cursorRawQuery.getString(i);
            lxiVar.b = cursorRawQuery.getString(3);
            lxiVar.c = cursorRawQuery.getInt(4);
            lxiVar.d = cursorRawQuery.getString(5);
            lxiVar.e = cursorRawQuery.getString(6);
            lxiVar.f = H(cursorRawQuery.getString(7));
            lxiVar.g = H(cursorRawQuery.getString(8));
            lxiVar.h = cursorRawQuery.getInt(9);
            map.put(cursorRawQuery.getString(0), new lxj(lxiVar));
        }
        cursorRawQuery.close();
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final myg C(String str) {
        a.x();
        myg mygVar = (myg) l(new HashSet(Arrays.asList(str))).get(str);
        if (mygVar == null) {
            return null;
        }
        Cursor cursorRawQuery = this.e.rawQuery("SELECT TI.train_name, TIL.train_name FROM train_info AS TI LEFT JOIN train_info_local AS TIL ON TI.train_no = TIL.train_no WHERE TI.train_no=?", new String[]{str});
        if (cursorRawQuery.getCount() == 0) {
            cursorRawQuery.close();
            return null;
        }
        cursorRawQuery.moveToFirst();
        mygVar.a = cursorRawQuery.getString(B(cursorRawQuery.getString(1)) ? 1 : 0);
        cursorRawQuery.close();
        return mygVar;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final kud a(String str) {
        a.x();
        Cursor cursorRawQuery = this.e.rawQuery("SELECT lat, lng FROM station_info where station_code=?", new String[]{str});
        if (!cursorRawQuery.moveToNext()) {
            cursorRawQuery.close();
            return null;
        }
        kud kudVar = new kud(cursorRawQuery.getDouble(0), cursorRawQuery.getDouble(1));
        cursorRawQuery.close();
        return kudVar;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final lgy b(String str) {
        ArrayList arrayList = new ArrayList();
        arrayList.add(str);
        return (lgy) r(arrayList).get(str);
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final lwp c(String str) {
        return (lwp) t(new HashSet(Arrays.asList(Integer.valueOf(Integer.parseInt(str))))).get(str);
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final lww d(ArrayList arrayList, String str) {
        int size = arrayList.size();
        int i = 0;
        while (i < size) {
            lww lwwVar = (lww) arrayList.get(i);
            i++;
            if (lwwVar.b.equals(str)) {
                lww lwwVar2 = (lww) arrayList.get(0);
                lwwVar.e = (lwwVar.e + ((lwwVar.j - lwwVar2.j) * 1440)) - lwwVar2.e;
                return lwwVar;
            }
        }
        return null;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final Station e(String str) {
        a.x();
        Cursor cursorRawQuery = this.e.rawQuery("SELECT SI.station_code, SI.title, SIL.title, SI.place_id, SI.lat, SI.lng FROM station_info AS SI LEFT JOIN station_info_local AS SIL ON SI.gid = SIL.gid WHERE  SI.station_code = ?", new String[]{str});
        String strA = null;
        while (cursorRawQuery.moveToNext()) {
            try {
                String string = B(cursorRawQuery.getString(2)) ? cursorRawQuery.getString(2) : cursorRawQuery.getString(1);
                String string2 = cursorRawQuery.getString(3);
                try {
                    if (B(string2)) {
                        strA = jzq.a(string2);
                    }
                } catch (IllegalArgumentException e) {
                    kua.a(e);
                }
                lxd lxdVarM = Station.m();
                lxdVarM.a = cursorRawQuery.getString(0);
                lxdVarM.b = AppUtils.G(string);
                lxdVarM.f = string2;
                lxdVarM.g = strA;
                lxdVarM.b(cursorRawQuery.getDouble(4));
                lxdVarM.c(cursorRawQuery.getDouble(5));
                Station stationA = lxdVarM.a();
                cursorRawQuery.close();
                return stationA;
            } catch (RuntimeException e2) {
                kua.a(e2);
            }
        }
        cursorRawQuery.close();
        lxd lxdVarM2 = Station.m();
        lxdVarM2.a = str;
        lxdVarM2.b = str;
        return lxdVarM2.a();
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    /* JADX DEBUG: Multi-variable search result rejected for r0v21, resolved type: java.util.HashSet */
    /* JADX DEBUG: Multi-variable search result rejected for r0v24, resolved type: java.util.HashSet */
    /* JADX WARN: Multi-variable type inference failed */
    /* JADX WARN: Removed duplicated region for block: B:47:0x00d8 A[EXC_TOP_SPLITTER, SYNTHETIC] */
    /* JADX WARN: Type inference failed for: r1v4, types: [java.lang.Object, java.util.Collection] */
    /* JADX WARN: Type inference failed for: r1v5, types: [java.lang.Object, java.util.Collection] */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
    */
    public final String g(ldo ldoVar) {
        ZipFile zipFile;
        BufferedReader bufferedReader;
        Object objAH;
        String str = (String) this.i.get(ldoVar.c);
        if (str != null) {
            return str;
        }
        Context context = this.l;
        HashSet hashSet = new HashSet(Arrays.asList(ldoVar.n));
        HashSet hashSet2 = new HashSet(Arrays.asList(ldoVar.m));
        if (mmp.f().d("empty_train_results")) {
            objAH = new HashSet();
        } else {
            Calendar calendar = Calendar.getInstance();
            int i = (calendar.get(11) * 60) + calendar.get(12);
            HashSet hashSet3 = new HashSet();
            new Date().getTime();
            boolean z = hashSet2.size() == 0;
            lwg lwgVar = new lwg(hashSet, hashSet2, hashSet3);
            String strBk = jca.bk(context);
            int i2 = (i - 15) % 1440;
            int i3 = i2 + 495;
            InputStream inputStreamOpen = null;
            if (strBk == null) {
                objAH = null;
                if (objAH == null) {
                    try {
                        inputStreamOpen = context.getAssets().open("train_info/" + new StringBuffer("irihtnum").reverse().toString());
                    } catch (IOException e) {
                        kua.a(e);
                    }
                    objAH = a.aH(new DataInputStream(new BufferedInputStream(new DataInputStream(inputStreamOpen))), this.f, lwgVar, z, i2, i3);
                    new Date().getTime();
                    if (objAH == null) {
                        if (!z) {
                            ((HashSet) lwgVar.a).retainAll(lwgVar.b);
                        }
                        ((HashSet) lwgVar.a).removeAll(lwgVar.c);
                        objAH = lwgVar.a;
                    }
                }
            } else {
                try {
                    zipFile = new ZipFile(strBk);
                    bufferedReader = new BufferedReader(new InputStreamReader(zipFile.getInputStream(zipFile.getEntry("deleted.txt")), "UTF-8"));
                } catch (IOException e2) {
                    kua.a(e2);
                    objAH = null;
                }
                while (true) {
                    String line = bufferedReader.readLine();
                    if (line == null) {
                        break;
                    }
                    ((HashSet) lwgVar.c).add(Integer.valueOf(Integer.parseInt(line)));
                    if (objAH == null) {
                    }
                }
                objAH = a.aH(new DataInputStream(new BufferedInputStream(new DataInputStream(zipFile.getInputStream(zipFile.getEntry("patch_src_station_index.bin"))))), this.f, lwgVar, z, i2, i3);
                if (objAH == null) {
                }
            }
        }
        String str2 = ldoVar.e;
        Iterator it = ((HashSet) objAH).iterator();
        String str3 = str2;
        while (true) {
            if (!it.hasNext()) {
                str2 = str3;
                break;
            }
            Integer num = (Integer) it.next();
            num.intValue();
            String str4 = String.format("%05d", num);
            if (str4.equals(str2)) {
                break;
            }
            if (true == str4.substring(0, 5).equals(str2)) {
                str3 = str4;
            }
        }
        this.i.put(ldoVar.c, str2);
        return str2;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    @Override // com.whereismytrain.commonandroidutils.sqliteAssetHelper.SQLiteAssetHelper, android.database.sqlite.SQLiteOpenHelper
    public final synchronized SQLiteDatabase getReadableDatabase() {
        SQLiteDatabase sQLiteDatabaseD;
        SQLiteDatabase readableDatabase = super.getReadableDatabase();
        this.e = readableDatabase;
        sQLiteDatabaseD = D(readableDatabase);
        this.e = sQLiteDatabaseD;
        return sQLiteDatabaseD;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    @Override // com.whereismytrain.commonandroidutils.sqliteAssetHelper.SQLiteAssetHelper, android.database.sqlite.SQLiteOpenHelper
    public final synchronized SQLiteDatabase getWritableDatabase() {
        SQLiteDatabase sQLiteDatabaseD;
        try {
            this.e = super.getWritableDatabase();
        } catch (SQLiteException e) {
            kua.a(e);
        }
        sQLiteDatabaseD = D(this.e);
        this.e = sQLiteDatabaseD;
        return sQLiteDatabaseD;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final String h(String str) {
        a.x();
        Cursor cursorRawQuery = this.e.rawQuery("SELECT TI.train_name, TIL.train_name FROM train_info AS TI LEFT JOIN train_info_local AS TIL ON TI.train_no = TIL.train_no WHERE TI.train_no = ?", new String[]{str});
        String string = HttpUrl.FRAGMENT_ENCODE_SET;
        while (cursorRawQuery.moveToNext()) {
            string = B(cursorRawQuery.getString(1)) ? cursorRawQuery.getString(1) : cursorRawQuery.getString(0);
        }
        cursorRawQuery.close();
        return string;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final ArrayList i(String str, List list) {
        ArrayList arrayList = new ArrayList();
        if (list != null && !list.isEmpty()) {
            String strDe = a.de(AppUtils.E(list.size()), "SELECT SI.station_code, SI.title, SIL.title, SI.pop FROM station_info AS SI LEFT JOIN station_info_local AS SIL ON SI.gid = SIL.gid WHERE  SI.station_code IN (", ") AND city = ? ORDER BY SI.pop DESC ");
            int size = list.size();
            String[] strArr = new String[size + 1];
            list.toArray(strArr);
            strArr[size] = str;
            Cursor cursorRawQuery = this.e.rawQuery(strDe, strArr);
            while (cursorRawQuery.moveToNext()) {
                try {
                    try {
                        String string = B(cursorRawQuery.getString(2)) ? cursorRawQuery.getString(2) : cursorRawQuery.getString(1);
                        lxd lxdVarM = Station.m();
                        lxdVarM.a = cursorRawQuery.getString(0);
                        lxdVarM.b = AppUtils.G(string);
                        lxdVarM.d(cursorRawQuery.getInt(3));
                        lxdVarM.e = str;
                        lxdVarM.h = ljb.a;
                        arrayList.add(lxdVarM.a());
                    } catch (RuntimeException e) {
                        kua.a(e);
                    }
                } catch (Throwable th) {
                    if (cursorRawQuery != null) {
                        try {
                            cursorRawQuery.close();
                        } catch (Throwable th2) {
                            th.addSuppressed(th2);
                        }
                    }
                    throw th;
                }
            }
            if (cursorRawQuery != null) {
                cursorRawQuery.close();
            }
        }
        return arrayList;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final ArrayList j(String str) {
        ArrayList arrayList = new ArrayList();
        a.x();
        Cursor cursorRawQuery = this.e.rawQuery("SELECT to_stations FROM from_to_suggestions WHERE from_station = ?", new String[]{str});
        while (cursorRawQuery.moveToNext()) {
            Iterator it = jql.l(',').b(cursorRawQuery.getString(0)).iterator();
            while (it.hasNext()) {
                arrayList.add((String) it.next());
            }
        }
        cursorRawQuery.close();
        return arrayList;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final Date k(ldo ldoVar) {
        lww lwwVar;
        lww lwwVar2;
        String strG = g(ldoVar);
        try {
            int i = 0;
            LinkedHashMap linkedHashMapT = t(new HashSet(Arrays.asList(Integer.valueOf(Integer.parseInt(strG)))));
            if (linkedHashMapT.size() > 0) {
                ArrayList arrayList = ((lwp) linkedHashMapT.get(strG)).a;
                try {
                    Date date = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss", Locale.ENGLISH).parse(ldoVar.a);
                    int size = arrayList.size();
                    int i2 = 0;
                    while (true) {
                        if (i2 >= size) {
                            lwwVar = null;
                            break;
                        }
                        lwwVar = (lww) arrayList.get(i2);
                        i2++;
                        if (lwwVar.b.equals(ldoVar.m)) {
                            break;
                        }
                    }
                    int size2 = arrayList.size();
                    while (true) {
                        if (i >= size2) {
                            lwwVar2 = null;
                            break;
                        }
                        lwwVar2 = (lww) arrayList.get(i);
                        i++;
                        if (lwwVar2.b.equals(ldoVar.n)) {
                            break;
                        }
                    }
                    if (lwwVar != null && lwwVar2 != null) {
                        int iAbs = Math.abs(lwwVar.j - lwwVar2.j);
                        String strB = AppUtils.B(lwwVar.e);
                        ldoVar.f = new SimpleDateFormat("dd-MM-yyy", Locale.ENGLISH).format(a.Z(ldoVar.q, 1 - lwwVar2.j));
                        return AppUtils.L(date, strB, iAbs);
                    }
                } catch (ParseException e) {
                    kua.a(e);
                    return null;
                }
            } else {
                mnr.i("pnr card train_no_not_found: ".concat(String.valueOf(strG)));
            }
        } catch (NumberFormatException unused) {
        }
        return null;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final HashMap l(HashSet hashSet) {
        HashMap map = new HashMap();
        HashSet hashSet2 = new HashSet();
        Iterator it = hashSet.iterator();
        while (it.hasNext()) {
            hashSet2.add(Integer.valueOf(Integer.parseInt((String) it.next())));
        }
        for (Map.Entry entry : u(hashSet2, true).entrySet()) {
            myg mygVar = new myg();
            lwp lwpVar = (lwp) entry.getValue();
            ArrayList arrayList = lwpVar.a;
            mygVar.d = ((lww) arrayList.get(0)).b;
            mygVar.c = ((lww) fzk.F(arrayList)).b;
            mygVar.b = lwpVar;
            map.put((String) entry.getKey(), mygVar);
        }
        return map;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final HashMap m(HashSet hashSet) {
        HashMap map = new HashMap();
        if (hashSet.size() == 0) {
            return map;
        }
        a.x();
        String[] strArr = new String[hashSet.size()];
        hashSet.toArray(strArr);
        Cursor cursorRawQuery = this.e.rawQuery(a.de(AppUtils.E(hashSet.size()), "SELECT SI.station_code, SI.title, SIL.title, SI.lat, SI.lng, SI.wifi_station FROM station_info AS SI LEFT JOIN station_info_local AS SIL ON SI.gid = SIL.gid WHERE SI.station_code IN (", ")"), strArr);
        while (cursorRawQuery.moveToNext()) {
            String string = B(cursorRawQuery.getString(2)) ? cursorRawQuery.getString(2) : cursorRawQuery.getString(1);
            double d = cursorRawQuery.getDouble(3);
            double d2 = cursorRawQuery.getDouble(4);
            String string2 = cursorRawQuery.getString(0);
            cursorRawQuery.getString(0);
            map.put(string2, new nji(AppUtils.G(string), new kud(d, d2)));
        }
        cursorRawQuery.close();
        return map;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final HashMap n(HashSet hashSet) {
        HashSet hashSet2 = new HashSet();
        Iterator it = hashSet.iterator();
        while (it.hasNext()) {
            String str = (String) it.next();
            if (str != null && !str.isEmpty()) {
                hashSet2.add(str);
            }
        }
        HashMap map = new HashMap();
        if (!hashSet2.isEmpty()) {
            a.x();
            String[] strArr = new String[hashSet2.size()];
            hashSet2.toArray(strArr);
            Cursor cursorRawQuery = this.e.rawQuery(a.de(AppUtils.E(hashSet2.size()), "SELECT SI.station_code, SI.title, SIL.title FROM station_info AS SI LEFT JOIN station_info_local AS SIL ON SI.gid = SIL.gid WHERE SI.station_code IN (", ")"), strArr);
            while (cursorRawQuery.moveToNext()) {
                try {
                    map.put(cursorRawQuery.getString(0), AppUtils.G(B(cursorRawQuery.getString(2)) ? cursorRawQuery.getString(2) : cursorRawQuery.getString(1)));
                } catch (Throwable th) {
                    if (cursorRawQuery != null) {
                        try {
                            cursorRawQuery.close();
                        } catch (Throwable th2) {
                            th.addSuppressed(th2);
                        }
                    }
                    throw th;
                }
            }
            if (cursorRawQuery != null) {
                cursorRawQuery.close();
            }
        }
        return map;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final HashMap o(HashSet hashSet) {
        HashMap map = new HashMap();
        HashSet hashSet2 = new HashSet();
        Iterator it = hashSet.iterator();
        while (true) {
            int i = 0;
            while (it.hasNext()) {
                Integer num = (Integer) it.next();
                num.intValue();
                hashSet2.add(String.format(Locale.ENGLISH, "%05d", num));
                i++;
                if (i >= 999) {
                    break;
                }
            }
            A(hashSet2, map);
            return map;
            A(hashSet2, map);
            hashSet2.clear();
        }
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    @Override // com.whereismytrain.commonandroidutils.sqliteAssetHelper.SQLiteAssetHelper, android.database.sqlite.SQLiteOpenHelper
    public final void onUpgrade(SQLiteDatabase sQLiteDatabase, int i, int i2) {
        k = i;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final HashMap p(HashSet hashSet) {
        HashSet hashSet2 = new HashSet();
        Iterator it = hashSet.iterator();
        while (it.hasNext()) {
            Integer num = (Integer) it.next();
            num.intValue();
            hashSet2.add(String.format(Locale.ENGLISH, "%05d", num));
        }
        return q(hashSet2);
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final HashMap q(HashSet hashSet) {
        a.x();
        HashMap map = new HashMap();
        if (hashSet.isEmpty()) {
            return map;
        }
        String strDe = a.de(AppUtils.E(hashSet.size()), "SELECT TI.train_no, TI.train_name, TIL.train_name FROM train_info AS TI LEFT JOIN train_info_local AS TIL ON TI.train_no = TIL.train_no WHERE TI.train_no IN (", ")");
        String[] strArr = new String[hashSet.size()];
        hashSet.toArray(strArr);
        Cursor cursorRawQuery = this.e.rawQuery(strDe, strArr);
        while (cursorRawQuery.moveToNext()) {
            int i = 2;
            if (!B(cursorRawQuery.getString(2))) {
                i = 1;
            }
            map.put(cursorRawQuery.getString(0), AppUtils.G(cursorRawQuery.getString(i)));
        }
        cursorRawQuery.close();
        return map;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final HashMap r(ArrayList arrayList) {
        a.x();
        HashMap map = new HashMap();
        if (!arrayList.isEmpty()) {
            int size = arrayList.size();
            Cursor cursor = null;
            int i = 0;
            while (i < size) {
                int i2 = i + 999;
                List listSubList = arrayList.subList(i, Math.min(i2, size));
                int size2 = listSubList.size();
                String[] strArr = new String[size2];
                listSubList.toArray(strArr);
                Cursor cursorRawQuery = this.e.rawQuery(a.de(AppUtils.E(size2), "select train_no, train_type, city from train_info where train_no in (", ")"), strArr);
                while (cursorRawQuery.moveToNext()) {
                    map.put(cursorRawQuery.getString(0), new lgy(cursorRawQuery.getString(1), cursorRawQuery.getString(2)));
                }
                i = i2;
                cursor = cursorRawQuery;
            }
            if (cursor != null) {
                cursor.close();
            }
        }
        return map;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final HashSet s() {
        HashSet hashSet = new HashSet();
        String strBk = jca.bk((Context) this.h.get());
        if (strBk != null) {
            try {
                ZipFile zipFile = new ZipFile(strBk);
                BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(zipFile.getInputStream(zipFile.getEntry("deleted.txt")), StandardCharsets.UTF_8));
                while (true) {
                    String line = bufferedReader.readLine();
                    if (line == null) {
                        break;
                    }
                    hashSet.add(Integer.valueOf(Integer.parseInt(line)));
                }
            } catch (IOException e) {
                kua.a(e);
                return hashSet;
            }
        }
        return hashSet;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final LinkedHashMap t(HashSet hashSet) {
        return u(hashSet, false);
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final LinkedHashMap u(HashSet hashSet, boolean z) throws Throwable {
        long time = new Date().getTime();
        LinkedHashMap linkedHashMap = new LinkedHashMap();
        HashSet hashSet2 = new HashSet();
        Iterator it = hashSet.iterator();
        while (it.hasNext()) {
            Integer num = (Integer) it.next();
            String str = String.format(Locale.ENGLISH, "%05d", num);
            lwp lwpVar = (lwp) this.j.get(str);
            if (lwpVar != null) {
                hashSet2.add(num);
                linkedHashMap.put(str, new lwp(lwpVar));
            }
        }
        hashSet.removeAll(hashSet2);
        FirebaseCrashlytics firebaseCrashlytics = this.m;
        firebaseCrashlytics.log("done getRoutSegmentsFromCache");
        if (!hashSet.isEmpty()) {
            Context context = (Context) this.h.get();
            firebaseCrashlytics.log("getRouteSegmentsFromPatch");
            String strBk = jca.bk(context);
            if (strBk != null) {
                try {
                    ZipFile zipFile = new ZipFile(strBk);
                    G(new DataInputStream(new BufferedInputStream(new DataInputStream(zipFile.getInputStream(zipFile.getEntry(AppUtils.F("ilgnij")))))), hashSet, linkedHashMap, true);
                    String.valueOf(hashSet);
                    zipFile.close();
                } catch (IOException unused) {
                    this.m.log("ioError in getRouteSegmentsFromPatch");
                }
            }
            FirebaseCrashlytics firebaseCrashlytics2 = this.m;
            firebaseCrashlytics2.log("done getRoutSegmentsFromPatch");
            if (!hashSet.isEmpty()) {
                LinkedHashMap linkedHashMap2 = new LinkedHashMap();
                Iterator it2 = hashSet.iterator();
                while (it2.hasNext()) {
                    Integer num2 = (Integer) it2.next();
                    int iIntValue = num2.intValue();
                    String string = (String) b.get(Integer.toString(iIntValue));
                    if (string == null) {
                        string = new StringBuilder("oodal").reverse().toString();
                    }
                    HashSet hashSet3 = (HashSet) linkedHashMap2.get(string);
                    if (hashSet3 == null) {
                        hashSet3 = new HashSet();
                        linkedHashMap2.put(string, hashSet3);
                    }
                    if (linkedHashMap.get(Integer.toString(iIntValue)) == null) {
                        hashSet3.add(num2);
                    }
                }
                firebaseCrashlytics2.log("going to populate");
                for (Map.Entry entry : linkedHashMap2.entrySet()) {
                    String str2 = (String) entry.getKey();
                    HashSet hashSet4 = (HashSet) entry.getValue();
                    try {
                        G(new DataInputStream(new BufferedInputStream(new DataInputStream(((Context) this.h.get()).getAssets().open(a.dl(str2, "t/"))))), hashSet4, linkedHashMap, z);
                        if (!hashSet4.isEmpty()) {
                            String.valueOf(hashSet4);
                        }
                    } catch (IOException e) {
                        kua.a(e);
                    }
                }
                String.valueOf(new Date().getTime() - time);
                String.valueOf(hashSet);
                String.valueOf(linkedHashMap2.keySet());
                hashSet.size();
                this.m.log("getRouteSegmentsDone");
            }
        }
        return linkedHashMap;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final LinkedHashMap v() {
        new Date().getTime();
        a.x();
        Cursor cursorRawQuery = this.e.rawQuery("select gid, station_code from station_info", null);
        while (cursorRawQuery.moveToNext()) {
            try {
                this.f.put(Short.valueOf(cursorRawQuery.getShort(0)), cursorRawQuery.getString(1));
            } catch (Throwable th) {
                if (cursorRawQuery != null) {
                    try {
                        cursorRawQuery.close();
                    } catch (Throwable th2) {
                        th.addSuppressed(th2);
                    }
                }
                throw th;
            }
        }
        new Date().getTime();
        if (cursorRawQuery != null) {
            cursorRawQuery.close();
        }
        return this.f;
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final void w(int i, Set set, String str, String[] strArr, ArrayList arrayList) {
        Arrays.toString(strArr);
        Cursor cursorRawQuery = this.e.rawQuery(str, strArr);
        int i2 = 0;
        for (boolean zMoveToNext = cursorRawQuery.moveToNext(); zMoveToNext && i2 != i; zMoveToNext = cursorRawQuery.moveToNext()) {
            try {
                String string = cursorRawQuery.getString(0);
                if (!set.contains(string)) {
                    String string2 = cursorRawQuery.getString(1);
                    String string3 = cursorRawQuery.getString(2);
                    arrayList.add(new lxf(string, true == B(string3) ? string3 : string2, cursorRawQuery.getInt(3), ljb.a));
                    set.add(string);
                    i2++;
                }
            } catch (RuntimeException e) {
                e.toString();
            }
        }
        cursorRawQuery.close();
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final void x() {
        if (this.e.isOpen()) {
            return;
        }
        new Date().getTime();
        this.e = getReadableDatabase();
        new Date().getTime();
    }

    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    /* JADX WARN: Removed duplicated region for block: B:21:0x00b6 A[DONT_GENERATE] */
    /* JADX WARN: Removed duplicated region for block: B:34:? A[RETURN, SYNTHETIC] */
    /*
        Code decompiled incorrectly, please refer to instructions dump.
    */
    public final void y() {
        try {
            try {
                try {
                    SQLiteDatabase writableDatabase = getWritableDatabase();
                    this.e = writableDatabase;
                    writableDatabase.execSQL("DELETE FROM from_to_suggestions");
                } finally {
                    if (this.e.inTransaction()) {
                        this.e.endTransaction();
                    }
                }
            } catch (SQLiteException e) {
                kua.a(e);
            }
            this.e = getWritableDatabase();
            InputStream inputStreamOpen = ((Context) this.h.get()).getApplicationContext().getAssets().open(new StringBuilder("odorf").reverse().toString());
            DataInputStream dataInputStream = new DataInputStream(new BufferedInputStream(new DataInputStream(inputStreamOpen)));
            ContentValues contentValues = new ContentValues();
            this.e.beginTransaction();
            while (true) {
                try {
                    short s = dataInputStream.readShort();
                    int i = dataInputStream.readShort();
                    String[] strArr = new String[i];
                    for (int i2 = 0; i2 < i; i2++) {
                        strArr[i2] = (String) this.f.get(Short.valueOf(dataInputStream.readShort()));
                    }
                    contentValues.put("from_station", (String) this.f.get(Short.valueOf(s)));
                    contentValues.put("to_stations", TextUtils.join(",", strArr));
                    this.e.insert("from_to_suggestions", null, contentValues);
                } catch (EOFException unused) {
                    this.e.setTransactionSuccessful();
                    dataInputStream.close();
                    inputStreamOpen.close();
                }
            }
        } catch (Exception e2) {
            kua.a(e2);
        }
    }

    /* JADX DEBUG: Another duplicated slice has different insns count: {[IGET, INVOKE]}, finally: {[IGET, INVOKE, IGET, INVOKE, IF] complete} */
    /* JADX DEBUG: Don't trust debug lines info. Lines numbers was adjusted: min line is 1 */
    public final void z(String str) {
        InputStream inputStreamOpen;
        InputStream inputStreamOpen2;
        InputStream inputStreamOpen3;
        try {
            SQLiteDatabase writableDatabase = getWritableDatabase();
            this.e = writableDatabase;
            writableDatabase.execSQL("DELETE FROM station_info_local");
            this.e.execSQL("DELETE FROM train_info_local");
            this.e.execSQL("DELETE FROM station_aka_info_local");
        } catch (SQLiteException e) {
            kua.a(e);
        }
        if (str.equals("en")) {
            return;
        }
        try {
            try {
                try {
                    this.e = getWritableDatabase();
                    try {
                        inputStreamOpen3 = ((Context) this.h.get()).getApplicationContext().getAssets().open(a.dl(str, "local/station_info_"));
                    } catch (IOException e2) {
                        kua.a(e2);
                        inputStreamOpen3 = null;
                    }
                    DataInputStream dataInputStream = new DataInputStream(new BufferedInputStream(new DataInputStream(inputStreamOpen3)));
                    this.e.beginTransaction();
                    byte[] bArr = new byte[UserMetadata.MAX_ATTRIBUTE_SIZE];
                    while (dataInputStream.available() != 0) {
                        ContentValues contentValues = new ContentValues();
                        short s = dataInputStream.readShort();
                        short s2 = dataInputStream.readShort();
                        dataInputStream.read(bArr, 0, s2);
                        contentValues.put("gid", Short.valueOf(s));
                        contentValues.put("title", kou.g(AppUtils.a, Arrays.copyOfRange(bArr, 0, (int) s2)));
                        this.e.replace("station_info_local", null, contentValues);
                    }
                    this.e.setTransactionSuccessful();
                    inputStreamOpen3.close();
                } catch (IOException e3) {
                    kua.a(e3);
                    if (this.e.inTransaction()) {
                    }
                }
            } catch (RuntimeException e4) {
                kua.a(e4);
                if (this.e.inTransaction()) {
                }
            }
            if (this.e.inTransaction()) {
                this.e.endTransaction();
            }
            try {
                try {
                    try {
                        this.e = getWritableDatabase();
                        try {
                            inputStreamOpen2 = ((Context) this.h.get()).getApplicationContext().getAssets().open(a.dl(str, "local/station_aka_info_"));
                        } catch (IOException e5) {
                            kua.a(e5);
                            inputStreamOpen2 = null;
                        }
                        DataInputStream dataInputStream2 = new DataInputStream(new BufferedInputStream(new DataInputStream(inputStreamOpen2)));
                        this.e.beginTransaction();
                        byte[] bArr2 = new byte[UserMetadata.MAX_ATTRIBUTE_SIZE];
                        while (dataInputStream2.available() != 0) {
                            ContentValues contentValues2 = new ContentValues();
                            short s3 = dataInputStream2.readShort();
                            dataInputStream2.read(bArr2, 0, s3);
                            String str2 = AppUtils.a;
                            contentValues2.put("station_code", kou.g(str2, Arrays.copyOfRange(bArr2, 0, (int) s3)));
                            short s4 = dataInputStream2.readShort();
                            dataInputStream2.read(bArr2, 0, s4);
                            contentValues2.put("title", kou.g(str2, Arrays.copyOfRange(bArr2, 0, (int) s4)));
                            this.e.replace("station_aka_info_local", null, contentValues2);
                        }
                        this.e.setTransactionSuccessful();
                        inputStreamOpen2.close();
                    } catch (RuntimeException e6) {
                        kua.a(e6);
                        if (this.e.inTransaction()) {
                        }
                    }
                } catch (IOException e7) {
                    kua.a(e7);
                    if (this.e.inTransaction()) {
                    }
                }
                if (this.e.inTransaction()) {
                    this.e.endTransaction();
                }
                try {
                    try {
                        try {
                            this.e = getWritableDatabase();
                            try {
                                inputStreamOpen = ((Context) this.h.get()).getApplicationContext().getAssets().open(a.dl(str, "local/train_info_"));
                            } catch (IOException e8) {
                                kua.a(e8);
                                inputStreamOpen = null;
                            }
                            DataInputStream dataInputStream3 = new DataInputStream(new BufferedInputStream(new DataInputStream(inputStreamOpen)));
                            this.e.beginTransaction();
                            byte[] bArr3 = new byte[UserMetadata.MAX_ATTRIBUTE_SIZE];
                            while (dataInputStream3.available() != 0) {
                                ContentValues contentValues3 = new ContentValues();
                                short s5 = dataInputStream3.readShort();
                                dataInputStream3.read(bArr3, 0, s5);
                                String str3 = AppUtils.a;
                                contentValues3.put("train_no", kou.g(str3, Arrays.copyOfRange(bArr3, 0, (int) s5)));
                                short s6 = dataInputStream3.readShort();
                                dataInputStream3.read(bArr3, 0, s6);
                                contentValues3.put("train_name", kou.g(str3, Arrays.copyOfRange(bArr3, 0, (int) s6)));
                                this.e.replace("train_info_local", null, contentValues3);
                            }
                            this.e.setTransactionSuccessful();
                            inputStreamOpen.close();
                            if (!this.e.inTransaction()) {
                                return;
                            }
                        } catch (RuntimeException e9) {
                            kua.a(e9);
                            if (!this.e.inTransaction()) {
                                return;
                            }
                        }
                    } catch (IOException e10) {
                        kua.a(e10);
                        if (!this.e.inTransaction()) {
                            return;
                        }
                    }
                    this.e.endTransaction();
                } catch (Throwable th) {
                    if (this.e.inTransaction()) {
                        this.e.endTransaction();
                    }
                    throw th;
                }
            } catch (Throwable th2) {
                if (this.e.inTransaction()) {
                    this.e.endTransaction();
                }
                throw th2;
            }
        } catch (Throwable th3) {
            if (this.e.inTransaction()) {
                this.e.endTransaction();
            }
            throw th3;
        }
    }
}